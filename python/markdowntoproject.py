
#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Township Market - Markdown Source Extractor

TUM_KODLAR.md içerisindeki:
- File başlıklarını bulur.
- Dosya yollarını çıkarır.
- İlgili kod bloklarını alır.
- Eksik klasörleri oluşturur.
- Dosyaların içeriklerini yazar.

Kullanım:
    python3 markdowntoproject.py
    python3 markdowntoproject.py --source ./TUM_KODLAR.md --output .
    python3 markdowntoproject.py --force
    python3 markdowntoproject.py --dry-run
"""

import argparse
import re
import sys

from pathlib import Path, PurePosixPath


FILE_PATTERN = re.compile(
    r"\*\*File:\*\*\s*`([^`]+)`\s*\n"
    r"\s*```[^\n]*\n"
    r"(.*?)"
    r"\n```",
    re.DOTALL
)


def extract_files(source: Path, output: Path, force: bool, dry_run: bool):
    if not source.exists():
        print(f"[ERROR] Kaynak dosya bulunamadı: {source}")
        sys.exit(1)

    content = source.read_text(encoding="utf-8")

    matches = list(FILE_PATTERN.finditer(content))

    if not matches:
        print("[ERROR] Markdown içerisinde dosya bulunamadı.")
        sys.exit(1)

    created = 0
    skipped = 0
    errors = 0

    print(f"\nKaynak: {source}")
    print(f"Hedef:  {output.resolve()}")
    print(f"Bulunan dosya: {len(matches)}")
    print("-" * 60)

    for match in matches:
        relative_path = match.group(1).strip()
        file_content = match.group(2)

        # Güvenlik: Mutlak yolları ve dizin dışına çıkışı engelle.
        relative = PurePosixPath(relative_path)

        if (
            relative.is_absolute()
            or ".." in relative.parts
            or not relative.parts
        ):
            print(f"[ERROR] Güvensiz dosya yolu: {relative_path}")
            errors += 1
            continue

        target = output.joinpath(*relative.parts)

        try:
            # Mevcut dosyaları varsayılan olarak koru.
            if target.exists() and not force:
                print(f"[SKIP]    {relative_path} (zaten mevcut)")
                skipped += 1
                continue

            if dry_run:
                print(f"[DRY RUN] {relative_path}")
                created += 1
                continue

            # Eksik klasörleri oluştur.
            target.parent.mkdir(parents=True, exist_ok=True)

            # Dosya içeriğini UTF-8 olarak yaz.
            target.write_text(
                file_content + "\n",
                encoding="utf-8",
                newline="\n"
            )

            print(f"[CREATED] {relative_path}")
            created += 1

        except OSError as error:
            print(f"[ERROR] {relative_path}: {error}")
            errors += 1

    print("-" * 60)
    print("İŞLEM TAMAMLANDI")
    print(f"Oluşturulan: {created}")
    print(f"Atlanan:     {skipped}")
    print(f"Hatalı:      {errors}")
    print(f"Toplam:      {len(matches)}")

    if dry_run:
        print("\n[INFO] Dry-run aktif. Hiçbir dosya oluşturulmadı.")


def main():
    parser = argparse.ArgumentParser(
        description="Township Market Markdown dosyalarını çıkar."
    )

    parser.add_argument(
        "--source",
        default="TUM_KODLAR.md",
        help="Kaynak Markdown dosyası."
    )

    parser.add_argument(
        "--output",
        default=".",
        help="Dosyaların oluşturulacağı proje kök dizini."
    )

    parser.add_argument(
        "--force",
        action="store_true",
        help="Mevcut dosyaların üzerine yaz."
    )

    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Dosya oluşturmadan işlemleri göster."
    )

    args = parser.parse_args()

    extract_files(
        source=Path(args.source),
        output=Path(args.output),
        force=args.force,
        dry_run=args.dry_run
    )


if __name__ == "__main__":
    main()
