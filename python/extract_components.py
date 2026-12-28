
from pathlib import Path
import re
import json
import argparse
import sys


# ============================================================
# CONFIG
# ============================================================

BLOCK_PATTERN = re.compile(
    r"<!--\s*@tamagui-v3:\s*(.*?)\s*-->",
    re.DOTALL
)

TRANSLATE_MARKER = "### translate json"

LOCALE_RELATIVE_PATH = Path(
    "clients/packages/ui/src/i18n/locales/en.ts"
)


# ============================================================
# ERRORS
# ============================================================

class ExtractionError(Exception):
    pass


# ============================================================
# JSON PARSER
# ============================================================

def reject_duplicate_json_keys(pairs):
    """
    Aynı JSON objesi içerisinde birebir tekrarlanan keyleri yakalar.
    """

    result = {}

    for key, value in pairs:

        if key in result:
            raise ExtractionError(
                f"JSON içerisinde duplicate key: {key}"
            )

        result[key] = value

    return result


def parse_json(content, source):
    try:
        return json.loads(
            content,
            object_pairs_hook=reject_duplicate_json_keys
        )

    except (json.JSONDecodeError, ExtractionError) as error:

        raise ExtractionError(
            f"\nJSON HATASI!\n"
            f"Kaynak: {source}\n"
            f"Hata: {error}"
        )


# ============================================================
# EXTRACT HTML BLOCKS
# ============================================================

def extract_blocks(html_content, source):

    components = []

    for match in BLOCK_PATTERN.finditer(html_content):

        block = match.group(1).strip()

        lines = block.splitlines()

        if not lines:
            continue

        file_path = lines[0].strip()

        body = "\n".join(lines[1:]).strip()

        if not re.search(r"\.(tsx|ts|jsx|js)$", file_path):
            continue

        translate_json = None

        if TRANSLATE_MARKER in body:

            code, translation = body.split(
                TRANSLATE_MARKER,
                1
            )

            body = code.strip()

            translation = translation.strip()

            if translation:

                translate_json = parse_json(
                    translation,
                    f"{source} -> {file_path}"
                )

                if not isinstance(translate_json, dict):

                    raise ExtractionError(
                        f"Translation JSON object olmalı: {source}"
                    )

        components.append({
            "path": file_path,
            "code": body,
            "translations": translate_json,
            "source": str(source)
        })

    return components


# ============================================================
# FLATTEN TRANSLATIONS
# ============================================================

def flatten_translations(data, prefix=""):

    result = {}

    for key, value in data.items():

        current = (
            f"{prefix}.{key}"
            if prefix
            else key
        )

        if isinstance(value, dict):

            if not value:
                result[current] = {}

            else:
                result.update(
                    flatten_translations(value, current)
                )

        else:
            result[current] = value

    return result


# ============================================================
# MERGE TRANSLATIONS
# ============================================================

def merge_translations(target, incoming, source):

    """
    Nested JSON objelerini recursive birleştirir.

    Aynı key + aynı value:
        Birleştir.

    Aynı key + farklı value:
        Hata ver.

    Farklı alt key:
        Ekle.
    """

    for key, value in incoming.items():

        if key not in target:

            target[key] = value
            continue

        existing = target[key]

        if isinstance(existing, dict) and isinstance(value, dict):

            merge_translations(
                existing,
                value,
                source
            )

        elif isinstance(existing, dict) or isinstance(value, dict):

            raise ExtractionError(
                f"\nLOCALIZATION STRUCTURE CONFLICT!\n"
                f"Key: {key}\n"
                f"Kaynak: {source}\n"
                f"Mevcut değer tipi: {type(existing).__name__}\n"
                f"Yeni değer tipi: {type(value).__name__}\n"
                "İşlem durduruldu."
            )

        elif existing == value:

            # Aynı key ve aynı value.
            # Hiçbir işlem yapma, mevcut kaydı koru.
            continue

        else:

            raise ExtractionError(
                f"\nLOCALIZATION VALUE CONFLICT!\n"
                f"Key: {key}\n"
                f"Mevcut value: {existing}\n"
                f"Yeni value: {value}\n"
                f"Kaynak: {source}\n"
                "İşlem durduruldu."
            )


def register_new_translations(
    target,
    incoming,
    source,
    seen_keys
):

    """
    Global localization kontrolü.

    Aynı key + aynı value:
        Kabul et.

    Aynı key + farklı value:
        Durdur.

    Farklı key:
        Ekle.
    """

    flattened = flatten_translations(incoming)

    for key, value in flattened.items():

        if key in seen_keys:

            previous_value, previous_source = seen_keys[key]

            if previous_value == value:

                print(
                    f"[MERGED] {key}"
                )

                continue

            raise ExtractionError(
                f"\nLOCALIZATION VALUE CONFLICT!\n"
                f"Key: {key}\n"
                f"İlk value: {previous_value}\n"
                f"Yeni value: {value}\n"
                f"İlk kaynak: {previous_source}\n"
                f"Yeni kaynak: {source}\n"
                "İşlem durduruldu."
            )

        else:

            seen_keys[key] = (
                value,
                source
            )

    merge_translations(
        target,
        incoming,
        source
    )


# ============================================================
# EXISTING EN.TS
# ============================================================

def load_existing_locale(locale_path):

    if not locale_path.exists():
        return {}

    content = locale_path.read_text(
        encoding="utf-8"
    )

    pattern = re.compile(
        r"(?:export\s+(?:const|let|var)\s+\w+\s*=\s*|"
        r"export\s+default\s*)"
        r"(\{.*\})"
        r"\s*(?:as\s+const)?\s*;?\s*$",
        re.DOTALL
    )

    match = pattern.search(content)

    if not match:

        raise ExtractionError(
            f"Mevcut en.ts formatı tanınamadı: {locale_path}\n"
            "Beklenen format: export const en = {...} as const"
        )

    existing = parse_json(
        match.group(1),
        str(locale_path)
    )

    if not isinstance(existing, dict):

        raise ExtractionError(
            "Mevcut en.ts bir object olmalı."
        )

    return existing


# ============================================================
# PATH VALIDATION
# ============================================================

def validate_path(file_path, output_dir):

    relative_path = Path(file_path)

    if relative_path.is_absolute():

        raise ExtractionError(
            f"Absolute dosya yolu kullanılamaz: {file_path}"
        )

    if ".." in relative_path.parts:

        raise ExtractionError(
            f"Güvenli olmayan dosya yolu: {file_path}"
        )

    destination = output_dir / relative_path

    try:

        destination.resolve().relative_to(
            output_dir.resolve()
        )

    except ValueError:

        raise ExtractionError(
            f"Output klasörü dışına yazılamaz: {file_path}"
        )

    return destination


# ============================================================
# MAIN EXPORT
# ============================================================

def export_components(
    input_dir,
    output_dir,
    overwrite=True
):

    html_files = sorted(
        input_dir.rglob("*.html")
    )

    print("\n" + "=" * 60)
    print("TAMAGUI COMPONENT EXTRACTOR")
    print("=" * 60)

    print(f"Bulunan HTML dosyası: {len(html_files)}")

    components = []

    translations = {}

    seen_keys = {}

    destinations = {}

    # --------------------------------------------------------
    # STEP 1: READ ALL HTML FILES
    # --------------------------------------------------------

    print("\n[1/4] HTML dosyaları taranıyor...\n")

    for html_file in html_files:

        print(f"[SCAN] {html_file}")

        try:

            content = html_file.read_text(
                encoding="utf-8"
            )

        except (OSError, UnicodeDecodeError) as error:

            raise ExtractionError(
                f"HTML okunamadı: {html_file}\n{error}"
            )

        extracted = extract_blocks(
            content,
            html_file
        )

        for component in extracted:

            destination = validate_path(
                component["path"],
                output_dir
            )

            relative = Path(
                component["path"]
            ).as_posix()

            # Aynı component dosya yolu iki kez kullanılamaz.
            if relative in destinations:

                raise ExtractionError(
                    f"\nDUPLICATE COMPONENT PATH!\n"
                    f"Dosya: {relative}\n"
                    f"İlk kaynak: {destinations[relative]}\n"
                    f"Yeni kaynak: {html_file}\n"
                    "İşlem durduruldu."
                )

            destinations[relative] = str(html_file)

            component["destination"] = destination

            components.append(component)

            # ------------------------------------------------
            # LOCALIZATION
            # ------------------------------------------------

            if component["translations"] is not None:

                register_new_translations(
                    translations,
                    component["translations"],
                    f"{html_file} -> {relative}",
                    seen_keys
                )

    print(f"\nComponent sayısı: {len(components)}")

    print(
        f"Unique localization key sayısı: {len(seen_keys)}"
    )

    # --------------------------------------------------------
    # STEP 2: MERGE EXISTING EN.TS
    # --------------------------------------------------------

    print("\n[2/4] Mevcut en.ts kontrol ediliyor...\n")

    locale_path = (
        output_dir / LOCALE_RELATIVE_PATH
    )

    existing_translations = load_existing_locale(
        locale_path
    )

    merged_translations = existing_translations.copy()

    merge_translations(
        merged_translations,
        translations,
        "Yeni HTML localization verileri"
    )

    # --------------------------------------------------------
    # STEP 3: VALIDATE ALL FILES
    # --------------------------------------------------------

    print("\n[3/4] Dosya kontrolleri yapılıyor...\n")

    if not overwrite:

        for component in components:

            if component["destination"].exists():

                raise ExtractionError(
                    f"Dosya zaten mevcut: "
                    f"{component['destination']}"
                )

    print("[OK] Duplicate kontrolleri başarılı.")

    print("[OK] Localization kontrolleri başarılı.")

    print("[OK] Dosya yolları güvenli.")

    # --------------------------------------------------------
    # STEP 4: WRITE FILES
    # --------------------------------------------------------

    print("\n[4/4] Dosyalar oluşturuluyor...\n")

    for component in components:

        destination = component["destination"]

        destination.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        destination.write_text(
            component["code"] + "\n",
            encoding="utf-8"
        )

        print(f"[COMPONENT] {destination}")

    # --------------------------------------------------------
    # WRITE EN.TS
    # --------------------------------------------------------

    locale_path.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    locale_content = (
        "export const en = "
        + json.dumps(
            merged_translations,
            ensure_ascii=False,
            indent=2
        )
        + " as const\n\n"
        + "export default en\n"
    )

    locale_path.write_text(
        locale_content,
        encoding="utf-8"
    )

    print(f"\n[LOCALE] {locale_path}")

    # --------------------------------------------------------
    # SUMMARY
    # --------------------------------------------------------

    print("\n" + "=" * 60)
    print("SUCCESS - EXPORT COMPLETED")
    print("=" * 60)

    print(f"HTML dosyaları: {len(html_files)}")
    print(f"Component: {len(components)}")
    print(f"Unique localization key: {len(seen_keys)}")

    print("=" * 60)


# ============================================================
# CLI
# ============================================================

def main():

    parser = argparse.ArgumentParser(
        description="Tamagui React + Localization Extractor"
    )

    parser.add_argument(
        "--input",
        required=True,
        help="Taranacak design klasörü"
    )

    parser.add_argument(
        "--output",
        default="src",
        help="Çıktı klasörü"
    )

    parser.add_argument(
        "--no-overwrite",
        action="store_true",
        help="Mevcut component dosyalarının üzerine yazma"
    )

    args = parser.parse_args()

    input_dir = Path(
        args.input
    ).resolve()

    output_dir = Path(
        args.output
    ).resolve()

    if not input_dir.exists() or not input_dir.is_dir():

        print(
            f"\nHATA: Input klasörü bulunamadı: {input_dir}"
        )

        sys.exit(1)

    try:

        export_components(
            input_dir=input_dir,
            output_dir=output_dir,
            overwrite=not args.no_overwrite
        )

    except ExtractionError as error:

        print("\n" + "!" * 60)
        print("EXPORT DURDURULDU!")
        print("!" * 60)

        print(error)

        print("\nHiçbir yeni dosya yazılmadı.")
        print("!" * 60)

        sys.exit(1)


if __name__ == "__main__":
    main()
