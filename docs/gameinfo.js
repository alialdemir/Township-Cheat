// Kullanım (Node.js):
//   node gameinfo.js kontrol GameInfo.xml
//   node gameinfo.js sifrele duz.xml GameInfo.enc "parola"
//   node gameinfo.js coz     GameInfo.enc duz.xml "parola"
// NOT: Bu, AES-256-GCM kullanan YENİ bir formattır. Oyununuzun eski şifrelemesi değildir.
const fs = require("fs");
const crypto = require("crypto");

const MAGIC = Buffer.from("GINF1");

// Dosya metin (UTF-8) olarak okunup kaydedildiyse baytlar EF BF BD'ye dönüşür.
function bozukSayisi(buf) {
  const isaret = Buffer.from([0xef, 0xbf, 0xbd]);
  let n = 0;
  for (let i = buf.indexOf(isaret); i !== -1; i = buf.indexOf(isaret, i + 3))
    n++;
  return n;
}

function sifrele(duz, parola) {
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv(
    "aes-256-gcm",
    crypto.scryptSync(parola, salt, 32),
    iv,
  );
  const veri = Buffer.concat([c.update(duz), c.final()]);
  return Buffer.concat([MAGIC, salt, iv, c.getAuthTag(), veri]);
}

function coz(buf, parola) {
  if (!buf.subarray(0, 5).equals(MAGIC))
    throw new Error("Bu dosya bu araçla şifrelenmemiş.");
  const salt = buf.subarray(5, 21);
  const iv = buf.subarray(21, 33);
  const tag = buf.subarray(33, 49);
  const d = crypto.createDecipheriv(
    "aes-256-gcm",
    crypto.scryptSync(parola, salt, 32),
    iv,
    { authTagLength: 16 },
  );
  d.setAuthTag(tag);
  return Buffer.concat([d.update(buf.subarray(49)), d.final()]); // yanlış parolada hata verir
}

const [komut, giris, cikis, parola] = process.argv.slice(2);
if (komut === "kontrol" && giris) {
  const n = bozukSayisi(fs.readFileSync(giris));
  console.log(
    n > 20
      ? `BOZUK olabilir: ${n} adet EF BF BD bulundu.`
      : `Sorun görünmüyor (${n}).`,
  );
} else if ((komut === "sifrele" || komut === "coz") && parola) {
  const f = komut === "sifrele" ? sifrele : coz;
  // encoding verme: dosya her zaman ham bayt (Buffer) olarak okunup yazılmalı
  fs.writeFileSync(cikis, f(fs.readFileSync(giris), parola), { flag: "wx" });
  console.log("Tamam:", cikis);
} else {
  console.log(
    "Komutlar: kontrol <dosya> | sifrele <giris> <cikis> <parola> | coz <giris> <cikis> <parola>",
  );
}
