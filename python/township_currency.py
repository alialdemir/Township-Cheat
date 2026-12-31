#!/usr/bin/env python3
"""
Township (macOS) yerel GameInfo.xml para düzenleyici.

Yalnızca üç alan değiştirilir:
  - money     : Altın (coins)
  - moneyCash : T-cash (yeşil para)
  - GHash     : moneyCash doğrulama hash'i (moneyCash değişince otomatik güncellenir)

Kod çözme / paketleme, repodaki `backend/src/modules/xml/ts-codec.ts`
(orijinal `ts_codec.py` portu) ile birebir uyumludur:
  0x79 (MurmurHash2 türevi XOR + delta) -> 8 bayt başlık (LZ4 magic + açılmış boyut)
  -> LZ4 raw blok -> <root> XML; toplam dosya boyutu (sıfır dolgu dahil) korunur.

GHash formülü `backend/src/modules/xml/resource-updater.ts` kaynaklıdır.

Kullanım:
  python3 python/township_currency.py --gold 2147483647 --cash 2147483647
  python3 python/township_currency.py --gold 500000
  python3 python/township_currency.py --cash 100000 --file /ozel/yol/GameInfo.xml
  python3 python/township_currency.py --decode-only --out GameInfo.decoded.xml

Güvenlik:
  - Oyun açıkken çalıştırmayın (script kontrol eder).
  - Değişiklikten önce `<dosya>.bak` yedeği alınır.
  - 32-bit signed sınırı: 2,147,483,647.
  - Yalnızca offline/yerel kayıt düzenleme içindir; sunucu senkronizasyonlu
    hesaplarda değerler geri alınabilir.
"""

from __future__ import annotations

import argparse
import gzip
import os
import re
import shutil
import struct
import subprocess
import sys
from pathlib import Path
from typing import Optional

# --- 0x79 codec sabitleri (ts-codec.ts) --------------------------------------
M = 0x5BD1E995
R = 24
TABLE_SIZE = 0x2D7
LZ4_MAGIC = bytes([0x04, 0x22, 0x4D, 0x18])
INT32_MIN = -(2**31)
INT32_MAX = 2**31 - 1
DEFAULT_GAMEINFO = Path(
    "~/Library/Containers/com.playrix.township-mac/Data/Documents/GameInfo.xml"
).expanduser()

_u32 = lambda v: v & 0xFFFFFFFF
_u8 = lambda v: v & 0xFF


def _signed32(v: int) -> int:
    v = _u32(v)
    return v - 0x100000000 if v >= 0x80000000 else v


def mmh2(data: bytes, length: int, seed: int) -> int:
    """MurmurHash2 (ts-codec.ts mmh2)."""
    h = _u32(seed ^ length)
    i = 0
    remaining = length
    while remaining >= 4:
        k = _u32(struct.unpack_from("<I", data, i)[0])
        k = _u32(k * M)
        k = _u32(k ^ (k >> R))
        k = _u32(k * M)
        h = _u32(h * M)
        h = _u32(h ^ k)
        i += 4
        remaining -= 4
    if remaining >= 3:
        h = _u32(h ^ (data[i + 2] << 16))
    if remaining >= 2:
        h = _u32(h ^ (data[i + 1] << 8))
    if remaining >= 1:
        h = _u32(h ^ data[i])
        h = _u32(h * M)
    h = _u32(h ^ (h >> 13))
    h = _u32(h * M)
    h = _u32(h ^ (h >> 15))
    return h


def get_hash_table(length: int, seed: int) -> bytes:
    table = bytearray(TABLE_SIZE)
    h = _u32(seed)
    for i in range(0, TABLE_SIZE, 4):
        key = struct.pack("<I", h)
        h = mmh2(key, 4, length)
        chunk = struct.pack("<I", h)[: min(4, TABLE_SIZE - i)]
        table[i : i + len(chunk)] = chunk
    return bytes(table)


def decode_0x79(data: bytes) -> bytes:
    if len(data) < 8 or data[0] != 0x79:
        raise ValueError("0x79 başlığı bekleniyordu; dosya geçerli bir GameInfo.xml değil")
    hash_length = int.from_bytes(data[1:4], "little")
    hash_seed = struct.unpack_from("<I", data, 4)[0]
    table = get_hash_table(hash_length, _u32(hash_seed + 4))

    total = len(data)
    size = _u32((hash_length - (total ^ 0xC5EED)) ^ 0x396A8)
    if size <= 0 or size > total - 8:
        raise ValueError(f"Geçersiz çözülen boyut: {size}")

    out = bytearray(data[8 : 8 + size])
    j = 0
    for i in range(size):
        value = out[i]
        if i > 0:
            value = _u8(value - out[i - 1])
        value ^= table[j]
        out[i] = value
        j = (j + 1) % TABLE_SIZE
    return bytes(out)


def encode_0x79(raw: bytes, seed: int, total_length: int) -> bytes:
    size = len(raw)
    hash_length = _u32((size ^ 0x396A8) + (total_length ^ 0xC5EED))
    if hash_length >= 1 << 24:
        raise ValueError("hash_length 24 bite sığmıyor")
    s = _u32(seed)

    out = bytearray(b"\x79" + hash_length.to_bytes(3, "little") + struct.pack("<I", s) + raw)
    table = get_hash_table(hash_length, _u32(s + 4))
    prev = 0
    j = 0
    for i in range(8, 8 + size):
        curr = out[i]
        out[i] = _u8(prev + (curr ^ table[j]))
        prev = curr
        j = (j + 1) % TABLE_SIZE
    return bytes(out)


# --- LZ4 raw blok (lz4 paketi varsa C, yoksa saf Python) ----------------------
try:
    import lz4.block as _lz4_block  # type: ignore
except ImportError:  # pragma: no cover
    _lz4_block = None


def _lz4_decompress_python(block: bytes, declared_size: int) -> bytes:
    """LZ4 raw block decompressor (bağımlılık gerektirmez)."""
    dst = bytearray()
    ip = 0
    n = len(block)
    while ip < n:
        token = block[ip]
        ip += 1
        lit_len = token >> 4
        if lit_len == 15:
            while True:
                if ip >= n:
                    raise ValueError("LZ4 literal uzunluğu eksik")
                b = block[ip]
                ip += 1
                lit_len += b
                if b != 255:
                    break
        if ip + lit_len > n:
            raise ValueError("LZ4 literal verisi eksik")
        dst.extend(block[ip : ip + lit_len])
        ip += lit_len
        if ip == n:
            break
        if ip + 2 > n:
            raise ValueError("LZ4 offset eksik")
        offset = block[ip] | (block[ip + 1] << 8)
        ip += 2
        if offset == 0 or offset > len(dst):
            raise ValueError(f"Geçersiz LZ4 offset: {offset}")
        match_len = (token & 0x0F) + 4
        if (token & 0x0F) == 15:
            while True:
                if ip >= n:
                    raise ValueError("LZ4 match uzunluğu eksik")
                b = block[ip]
                ip += 1
                match_len += b
                if b != 255:
                    break
        start = len(dst) - offset
        for k in range(match_len):
            dst.append(dst[start + k])
    if declared_size and len(dst) != declared_size:
        raise ValueError(f"LZ4 açılmış boyut uyuşmuyor: {len(dst)} != {declared_size}")
    return bytes(dst)


def _emit_literal_count(out: bytearray, count: int, token_low: int) -> None:
    extra = count - 15
    if extra >= 0:
        out.append((15 << 4) | token_low)
        while extra >= 255:
            out.append(255)
            extra -= 255
        out.append(extra)
    else:
        out.append((count << 4) | token_low)


def _lz4_compress_python(xml: bytes) -> bytes:
    """ts-codec.ts compressLz4Block ile aynı sınırlı hash-chain sıkıştırıcı."""
    import array

    length = len(xml)
    hash_log = 16
    head_size = 1 << hash_log
    chain_bits = 20
    chain_size = 1 << chain_bits
    chain_mask = chain_size - 1
    max_search = 32
    match_limit = length - 5
    search_limit = match_limit - 12

    head = array.array("i", [-1]) * head_size
    prev = array.array("i", [-1]) * chain_size
    out = bytearray()

    def hash_at(pos: int) -> int:
        return ((int.from_bytes(xml[pos : pos + 4], "little") * 2654435761) & 0xFFFFFFFF) >> (
            32 - hash_log
        )

    def insert(pos: int) -> None:
        h = hash_at(pos)
        prev[pos & chain_mask] = head[h]
        head[h] = pos

    anchor = 0
    ip = 0
    while ip <= search_limit:
        h = hash_at(ip)
        best_len = 0
        best_off = 0
        cand = head[h]
        steps = max_search
        while cand >= 0 and ip - cand <= 0xFFFF and steps > 0:
            steps -= 1
            if xml[cand : cand + 4] == xml[ip : ip + 4]:
                if (
                    best_len < 8
                    and cand + 8 <= ip
                    and ip + 8 <= match_limit
                    and xml[cand + 4 : cand + 8] == xml[ip + 4 : ip + 8]
                ):
                    rp = cand + 8
                    cp = ip + 8
                    while cp < match_limit and xml[cp] == xml[rp]:
                        cp += 1
                        rp += 1
                    best_len = cp - ip
                    best_off = ip - cand
                    if best_len >= 1024:
                        break
                elif best_len < 4:
                    best_len = 4
                    best_off = ip - cand
            nxt = prev[cand & chain_mask]
            if nxt < 0 or nxt + 4 > length or hash_at(nxt) != h:
                break
            cand = nxt
        insert(ip)

        if best_len >= 4:
            match_extra = best_len - 4
            literal_length = ip - anchor
            _emit_literal_count(out, literal_length, match_extra if match_extra < 15 else 15)
            out.extend(xml[anchor:ip])
            out.append(best_off & 0xFF)
            out.append((best_off >> 8) & 0xFF)
            if match_extra >= 15:
                extra = match_extra - 15
                while extra >= 255:
                    out.append(255)
                    extra -= 255
                out.append(extra)
            end = ip + best_len
            for p in range(ip + 1, min(end, search_limit + 1)):
                insert(p)
            ip = end
            anchor = ip
        else:
            ip += 1

    last_count = length - anchor
    _emit_literal_count(out, last_count, 0)
    out.extend(xml[anchor:])
    return bytes(out)


def lz4_decompress(payload: bytes, declared_size: int) -> bytes:
    block = payload[8:]
    if _lz4_block is not None:
        return _lz4_block.decompress(block, uncompressed_size=declared_size or None)
    return _lz4_decompress_python(block, declared_size)


def lz4_compress(xml: bytes) -> bytes:
    if _lz4_block is not None:
        try:
            block = _lz4_block.compress(xml, mode="high_compression", compression=12, store_size=False)
        except TypeError:
            block = _lz4_block.compress(xml, store_size=False)
    else:
        block = _lz4_compress_python(xml)
    return LZ4_MAGIC + struct.pack("<I", len(xml)) + block


# --- Üst seviye codec --------------------------------------------------------
def decode_buffer(data: bytes) -> bytes:
    outer = decode_0x79(data)
    if len(outer) >= 8 and outer[:4] == LZ4_MAGIC:
        return lz4_decompress(outer, struct.unpack_from("<I", outer, 4)[0])
    return gzip.decompress(outer)  # bazı sürümlerde gzip iç katman


def encode_buffer(xml: bytes, total_length: int, seed: Optional[int] = None) -> bytes:
    if seed is None:
        seed = int.from_bytes(os.urandom(4), "little")
    payload = lz4_compress(xml)
    enc = encode_0x79(payload, seed, total_length)
    if len(enc) > total_length:
        raise ValueError(
            f"Sıkıştırılmış veri ({len(enc)} bayt) orijinal dosya boyutuna ({total_length} bayt) sığmıyor."
        )
    return enc + bytes(total_length - len(enc))


# --- XML alan düzenleme ------------------------------------------------------
_GET_VAR = lambda name: re.compile(rf'<Var name="{re.escape(name)}" v="(-?\d+)"')


def get_var(xml: bytes, name: str) -> Optional[int]:
    m = _GET_VAR(name).search(xml.decode("latin1"))
    return int(m.group(1)) if m else None


def set_var(xml: bytes, name: str, value: int) -> tuple[bytes, Optional[int]]:
    """Yalnızca v="" alanını değiştirir; t="i" ve diğer tüm baytlar aynı kalır."""
    text = xml.decode("latin1")
    pat = re.compile(rf'(<Var name="{re.escape(name)}" v=")(-?\d+)(")')
    m = pat.search(text)
    if not m:
        return xml, None
    previous = int(m.group(2))
    updated = text[: m.start()] + m.group(1) + str(value) + m.group(3) + text[m.end() :]
    return updated.encode("latin1"), previous


def get_ghash(money_cash: int) -> int:
    """resource-updater.ts getGHash portu."""
    h = M
    ha1 = _u32(h * _u32(money_cash))
    v1 = _u32(h * _u32(ha1 ^ (ha1 >> 24))) ^ 0x81504308
    v13 = _u32(h * _u32(v1 ^ (v1 >> 13)))
    v2 = v13 ^ (v13 >> 15)
    return _signed32(v2)


def check_int32(name: str, value: int) -> None:
    if value < INT32_MIN or value > INT32_MAX:
        raise ValueError(f"{name} 32-bit sınırını aşıyor: {value}")


def is_game_running() -> bool:
    for pattern in ("-x", "Township"), ("-f", "com.playrix.township-mac"):
        try:
            r = subprocess.run(["pgrep", pattern[0], pattern[1]], capture_output=True, text=True)
            if r.returncode == 0 and r.stdout.strip():
                return True
        except Exception:
            pass
    return False


def main(argv: Optional[list[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="Township GameInfo.xml altın / T-cash düzenleyici")
    parser.add_argument("--file", type=Path, default=DEFAULT_GAMEINFO, help="GameInfo.xml yolu")
    parser.add_argument("--gold", type=int, help="Yeni altın (money) değeri")
    parser.add_argument("--cash", type=int, help="Yeni T-cash (moneyCash) değeri")
    parser.add_argument(
        "--add-gold", type=int, help="Mevcut altına ekle (örn. 1000000)"
    )
    parser.add_argument(
        "--add-cash", type=int, help="Mevcut T-cash'e ekle (örn. 1000)"
    )
    parser.add_argument("--decode-only", action="store_true", help="XML'i çözüp yaz, dosyayı değiştirme")
    parser.add_argument("--out", type=Path, help="--decode-only çıktı yolu")
    parser.add_argument("--no-backup", action="store_true", help=".bak yedeği alma")
    args = parser.parse_args(argv)

    if args.gold is not None and args.add_gold is not None:
        parser.error("--gold ve --add-gold birlikte kullanılamaz")
    if args.cash is not None and args.add_cash is not None:
        parser.error("--cash ve --add-cash birlikte kullanılamaz")
    if not args.decode_only and all(
        v is None for v in (args.gold, args.cash, args.add_gold, args.add_cash)
    ):
        parser.error("En az bir değer verin: --gold / --cash / --add-gold / --add-cash")

    path = args.file.expanduser()
    try:
        raw = path.read_bytes()
    except PermissionError as exc:
        print(
            f"HATA: {path} okunamadı (macOS izin kısıtı: Operation not permitted).\n"
            "Çözüm: Sistem Ayarları > Gizlilik ve Güvenlik > Tam Disk Erişimi\n"
            "üzerinden kullandığınız Terminal/iTerm uygulamasına izin verip terminali yeniden başlatın.\n"
            "Alternatif: Dosyayı Finder ile masaüstüne kopyalayıp --file ile düzenleyin,\n"
            "sonra Finder ile yerine geri kopyalayın.",
            file=sys.stderr,
        )
        raise SystemExit(1) from exc
    xml = decode_buffer(raw)

    if args.decode_only:
        out = args.out or path.with_name("GameInfo.decoded.xml")
        out.write_bytes(xml)
        print(f"Çözüldü: {out} ({len(xml)} bayt XML)")
        return 0

    if is_game_running():
        print("HATA: Township çalışıyor görünüyor. Önce oyunu tamamen kapatın.", file=sys.stderr)
        return 1

    gold = get_var(xml, "money")
    cash = get_var(xml, "moneyCash")
    ghash = get_var(xml, "GHash")
    if gold is None or cash is None or ghash is None:
        print("HATA: money / moneyCash / GHash alanlarından biri bulunamadı.", file=sys.stderr)
        return 1

    new_gold = gold if args.gold is None and args.add_gold is None else (
        args.gold if args.gold is not None else gold + args.add_gold
    )
    new_cash = cash if args.cash is None and args.add_cash is None else (
        args.cash if args.cash is not None else cash + args.add_cash
    )
    check_int32("money", new_gold)
    check_int32("moneyCash", new_cash)
    new_ghash = get_ghash(new_cash) if new_cash != cash else ghash

    updated = xml
    if new_gold != gold:
        updated, prev = set_var(updated, "money", new_gold)
        if prev is None:
            raise RuntimeError("money alanı güncellenemedi")
    if new_cash != cash:
        updated, prev = set_var(updated, "moneyCash", new_cash)
        if prev is None:
            raise RuntimeError("moneyCash alanı güncellenemedi")
        updated, prev = set_var(updated, "GHash", new_ghash)
        if prev is None:
            raise RuntimeError("GHash alanı güncellenemedi")

    encoded = encode_buffer(updated, len(raw))
    if len(encoded) != len(raw):
        raise RuntimeError("Dosya boyutu korunamadı")

    if not args.no_backup:
        backup = path.with_name(path.name + ".bak")
        if not backup.exists():
            shutil.copy2(path, backup)

    # Atomik yazım: önce geçici dosya, sonra değiştir
    tmp = path.with_name(path.name + ".tmp")
    try:
        tmp.write_bytes(encoded)
        os.replace(tmp, path)
    finally:
        if tmp.exists():
            tmp.unlink()

    print(f"money     : {gold} -> {new_gold}")
    print(f"moneyCash : {cash} -> {new_cash}")
    print(f"GHash     : {ghash} -> {new_ghash}")
    print(f"Dosya güncellendi: {path} ({len(encoded)} bayt, boyut korundu)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
