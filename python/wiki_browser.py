import json
import time
import re
import requests
import html2text

from pathlib import Path
from urllib.parse import urlparse, unquote, urljoin
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright


# =====================================================
# SETTINGS
# =====================================================

URLS_FILE = "urls.json"

BROWSER_URL = "https://chatgpt.com/"

SOURCE_DOMAIN = "https://township.fandom.com"
TARGET_DOMAIN = "https://townshipmarket.vercel.com"

OUTPUT_DIR = Path("markdown_v2")
PROFILE_DIR = "chatgpt_profile"
ERROR_FILE = Path("errors.json")

PROMPT_SELECTOR = '[name="prompt"]'
SEND_SELECTOR = '[data-send-label="Send message"]'
COPY_SELECTOR = '[aria-label="Copy response"]'

ASSISTANT_SELECTOR = '[data-message-author-role="assistant"]'

AI_TIMEOUT = 900
REQUEST_TIMEOUT = 60

SKIP_EXISTING = True

# Wiki metni bu boyutta parcalara bolunur (cevap silinirse kucult)
MAX_CHARS = 4000

# Makalenin toplam hedef uzunlugu (yaklasik)
TARGET_CHARS = 7500

OUTPUT_DIR.mkdir(exist_ok=True)


# =====================================================
# HTTP
# =====================================================

session = requests.Session()

session.headers.update({
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json"
})


# =====================================================
# HTML TO MARKDOWN
# =====================================================

converter = html2text.HTML2Text()

converter.body_width = 0
converter.ignore_images = False
converter.ignore_links = False
converter.ignore_tables = False
converter.unicode_snob = True


# =====================================================
# SEO PROMPT
# =====================================================

SEO_PROMPT = """
You are a professional gaming journalist, senior English
editor, SEO strategist, and Township content specialist.

TASK:
Rewrite the supplied article into a substantially original,
high-quality English article for Township Market.

This is a complete editorial rewriting task.
Do not simply replace words with synonyms.

REWRITING RULES:

1. Understand the entire source before rewriting.
2. Reconstruct sentences using independently written structures.
3. Rewrite every meaningful paragraph.
4. Improve clarity, readability and logical flow.
5. Use natural, professional native-level English.
6. Remove unnecessary repetition.
7. Combine related information where appropriate.
8. Maintain an informative and engaging gaming guide tone.
9. Preserve useful details.
10. Never invent information.
11. Summarize the content. Obey the LENGTH RULE at the end.

FACTUAL ACCURACY:

11. Preserve dates and years.
12. Preserve all numbers and percentages.
13. Preserve character, building, item and feature names.
14. Preserve historical gameplay information.
15. Never change factual meanings.
16. Do not present historical information as current.

SEO:

17. Use Township keywords naturally.
18. Create descriptive headings.
19. Use logical H1, H2 and H3 hierarchy.
20. Prioritize reader satisfaction and search intent.
21. Avoid keyword stuffing.
22. Make the content genuinely useful to players.

STRICT MARKDOWN OUTPUT:

Put the ENTIRE article inside ONE fenced code block.
Open it with ````text and close it with ````.
Write nothing before or after the code block.

Inside the code block use real Markdown syntax:
# for the title, ## and ### for headings, - for bullets,
**bold**, [text](URL) for links, and pipe tables with a
|---| separator row.

Never return HTML or JSON.
Preserve useful links. Do not invent links or images.
Keep EVERY image from the source as ![alt](URL), with the
URL copied exactly, next to the text it belongs to.
Cover all main topics of the source.
"""


# =====================================================
# LOAD JSON
# =====================================================

def load_urls():

    with open(URLS_FILE, "r", encoding="utf-8") as f:
        data = json.load(f)

    if not isinstance(data, list):
        raise ValueError("urls.json must be a JSON array")

    return data


# =====================================================
# FILENAME
# =====================================================

def safe_filename(url):

    name = unquote(
        urlparse(url).path.rstrip("/").split("/")[-1]
    )

    name = re.sub(
        r'[<>:"/\\|?*\x00-\x1f]',
        "_",
        name
    )

    return name or "article"


# =====================================================
# SAVE ERRORS
# =====================================================

def save_error(url, title, error):

    errors = []

    if ERROR_FILE.exists():

        try:
            errors = json.loads(
                ERROR_FILE.read_text(encoding="utf-8")
            )

            if not isinstance(errors, list):
                errors = []

        except Exception:
            errors = []

    errors.append({
        "url": url,
        "title": title,
        "error": str(error),
        "time": time.strftime("%Y-%m-%d %H:%M:%S")
    })

    ERROR_FILE.write_text(
        json.dumps(errors, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )


# =====================================================
# FETCH WIKI API
# =====================================================

def fetch_wiki_content(url):

    parsed = urlparse(url)

    if "/wiki/" not in parsed.path:
        raise ValueError("Invalid Wiki URL: " + url)

    page_name = unquote(
        parsed.path.split("/wiki/", 1)[1]
    )

    api_url = SOURCE_DOMAIN + "/api.php"

    params = {
        "action": "parse",
        "page": page_name,
        "prop": "text",
        "format": "json",
        "formatversion": "2"
    }

    print("[API] Fetching:", page_name)

    response = session.get(
        api_url,
        params=params,
        timeout=REQUEST_TIMEOUT
    )

    response.raise_for_status()

    data = response.json()

    if "error" in data:
        raise Exception(str(data["error"]))

    return data["parse"]["text"]


# =====================================================
# CLEAN SOURCE HTML
# =====================================================

def clean_html(html):

    soup = BeautifulSoup(html, "lxml")

    content = (
        soup.select_one("#mw-content-text")
        or soup.select_one(".mw-parser-output")
        or soup.body
    )

    if not content:
        raise Exception("Content not found")

    for element in content.select("""
        script, style, noscript,
        .mw-editsection, .navbox,
        .metadata, .noprint,
        .reference, .mw-references-wrap,
        .toc, .magnify,
        .hatnote, .ambox,
        .sistersitebox
    """):
        element.decompose()

    # Replace Fandom URLs with target website URLs
    for a in content.find_all("a", href=True):

        href = urljoin(SOURCE_DOMAIN, a["href"])

        if href.startswith(SOURCE_DOMAIN):
            href = TARGET_DOMAIN + href[len(SOURCE_DOMAIN):]

        a["href"] = href

    # Fix image URLs
    for img in content.find_all("img"):

        src = img.get("data-src") or img.get("src")

        if not src or src.startswith("data:"):
            img.decompose()
            continue

        # Kucuk resim yerine orijinal boyut
        src = re.sub(r"/scale-to-width(-down)?/\d+", "", src)
        img["src"] = urljoin(SOURCE_DOMAIN, src)

        # Resmi saran linki kaldir, sadece resim kalsin
        link = img.find_parent("a")

        if link:
            link.unwrap()

    return content


# =====================================================
# SOURCE HTML TO MARKDOWN
# =====================================================

def html_to_markdown(html):

    content = clean_html(html)

    markdown = converter.handle(str(content))

    markdown = re.sub(
        r"\n{3,}",
        "\n\n",
        markdown
    )

    return markdown.strip()


# =====================================================
# BUILD JSON
# =====================================================

def create_json_content(item, markdown):

    return {
        "source": {
            "website": "Township Wiki",
            "url": item.get("href") or item.get("url")
        },
        "article": {
            "title": item.get("title") or item.get("text") or "Township Guide",
            "language": "English",
            "content_format": "Markdown",
            "content": markdown
        },
        "instructions": {
            "task": "Original editorial rewriting",
            "preserve_facts": True,
            "preserve_dates": True,
            "preserve_numbers": True,
            "preserve_names": True,
            "output_format": "Markdown"
        }
    }


# =====================================================
# BUILD PROMPT
# =====================================================

def create_prompt(item, markdown):

    content = create_json_content(item, markdown)

    return (
        SEO_PROMPT
        + "\n\nSOURCE DATA (JSON):\n"
        + json.dumps(content, ensure_ascii=False, indent=2)
    )


# =====================================================
# UZUN METNI PARCALARA BOL
# =====================================================

def split_markdown(text, limit):

    chunks = []
    current = ""

    # Once paragraflardan, gerekirse satirlardan bol
    for block in text.split("\n\n"):

        pieces = [block] if len(block) <= limit else block.split("\n")

        for i, piece in enumerate(pieces):

            sep = "\n\n" if i == 0 else "\n"

            while len(piece) > limit:
                cut = piece.rfind(" ", 0, limit)
                cut = cut if cut > 0 else limit
                if current:
                    chunks.append(current)
                    current = ""
                chunks.append(piece[:cut])
                piece = piece[cut:].lstrip()

            if current and len(current) + len(sep) + len(piece) > limit:
                chunks.append(current)
                current = ""

            current = current + sep + piece if current else piece

    if current:
        chunks.append(current)

    return chunks



# =====================================================
# SAVE MARKDOWN IMMEDIATELY
# =====================================================

def save_markdown(filename, content):

    output_file = OUTPUT_DIR / (filename + ".md")

    if output_file.exists() and SKIP_EXISTING:
        print("[SKIP] Already exists:", output_file)
        return False

    if not content.strip():
        raise Exception("Empty Markdown content")

    output_file.write_text(
        content.strip() + "\n",
        encoding="utf-8"
    )

    print("[SAVED]", output_file)

    return True


# =====================================================
# WAIT UNTIL GENERATION FINISHES
# =====================================================

def read_code_block(page):

    # Sayfadaki en uzun kod blogu (her makale yeni sohbette)
    blocks = page.locator("pre code, .cm-content").all_inner_texts()

    if not blocks:
        blocks = page.locator("pre").all_inner_texts()

    return max(blocks, key=len, default="").replace("\u00a0", " ")


def wait_for_completion(page):

    print("[AI] Waiting for completion...")

    start = time.time()
    last_text = ""
    stable = 0
    debug_saved = False
    longest = 0
    gone = 0

    stop_button = page.locator(
        'button[data-testid="stop-button"], '
        'button[aria-label*="Stop"]'
    )

    while time.time() - start < AI_TIMEOUT:

        text = read_code_block(page)

        longest = max(longest, len(text))
        gone = gone + 1 if longest and not text else 0

        if gone >= 10:
            raise Exception(
                f"ChatGPT cevabi sildi ({longest} karakterden sonra). "
                "MAX_CHARS degerini kucult veya daha sonra dene"
            )

        if text and text == last_text and not stop_button.first.is_visible():
            stable += 1
        else:
            stable = 0

        # Metin 10 saniye degismediyse cevap bitmistir
        if stable >= 10:
            print("[AI] Completed")
            return

        last_text = text
        seconds = int(time.time() - start)

        if seconds % 10 == 0:
            print(f"[AI] {seconds} sn, kod blogu: {len(text)} karakter")

        # 90 saniyede kod blogu yoksa sayfayi incelemek icin kaydet
        if not text and seconds >= 90 and not debug_saved:
            Path("debug_page.html").write_text(
                page.content(), encoding="utf-8"
            )
            print("[DEBUG] debug_page.html kaydedildi")
            debug_saved = True

        time.sleep(1)

    raise TimeoutError("AI response timeout")


# =====================================================
# EXTRACT MARKDOWN
# =====================================================

def extract_markdown(page):

    text = read_code_block(page)

    # Ilk "# " basligindan oncesini at ("Copy code" gibi yazilar)
    title = re.search(r"(?<!#)#{1,3} (?!#).+", text)

    if not title:
        Path("debug_page.html").write_text(
            page.content(), encoding="utf-8"
        )
        raise Exception(
            "Markdown basligi bulunamadi, debug_page.html kaydedildi"
        )

    markdown = text[title.start():]
    markdown = re.sub(r"[?&]utm_source=chatgpt\.com", "", markdown)

    return markdown.strip()


# =====================================================
# PROCESS ONE PAGE
# =====================================================

def process_page(page, item, index, total):

    url = item.get("href") or item.get("url")

    if not url:
        raise ValueError("Missing URL")

    title = item.get("title") or item.get("text") or "Untitled"

    filename = safe_filename(url)

    output_file = OUTPUT_DIR / (filename + ".md")

    print("\n" + "=" * 60)
    print(f"[{index}/{total}] {title}")
    print("=" * 60)

    # Skip existing
    if SKIP_EXISTING and output_file.exists():
        print("[SKIP] Existing file")
        return "skipped"

    # Fetch
    html = fetch_wiki_content(url)

    # Extract
    source_markdown = html_to_markdown(html)

    if not source_markdown:
        raise Exception("Source content empty")

    print("[EXTRACTED]", len(source_markdown), "characters")

    chunks = split_markdown(source_markdown, MAX_CHARS)
    limit = TARGET_CHARS // len(chunks)
    results = []

    parts_dir = Path("parcalar")
    parts_dir.mkdir(exist_ok=True)

    for number, chunk in enumerate(chunks, 1):

        part_file = parts_dir / f"{filename}_{number}_{len(chunks)}.md"

        # Daha once yazilmis parcayi tekrar isteme
        if part_file.exists():
            results.append(part_file.read_text(encoding="utf-8"))
            continue

        print(f"[PARCA {number}/{len(chunks)}] {len(chunk)} karakter")

        prompt = create_prompt(item, chunk)

        prompt += (
            f"\n\nLENGTH RULE: Your whole Markdown answer must be about "
            f"{limit} characters and never more than {limit + 500}."
        )

        if len(chunks) > 1:
            prompt += (
                f"\nThe content above is PART {number} of {len(chunks)} "
                "of one article. Rewrite only this part. "
            )
            if number == 1:
                prompt += "Start with the # title. Do not write a conclusion."
            else:
                prompt += (
                    "Do not write a # title or an introduction. "
                    "Begin with a ## heading."
                )

        # Her parca icin yeni sohbet
        page.goto(BROWSER_URL, wait_until="domcontentloaded")

        prompt_box = page.locator(PROMPT_SELECTOR)
        prompt_box.wait_for(state="visible", timeout=300000)
        prompt_box.fill(prompt)

        send_button = page.locator(SEND_SELECTOR)
        send_button.wait_for(state="visible")
        send_button.click()

        print("[SEND] Prompt submitted")

        wait_for_completion(page)

        part = extract_markdown(page)
        part_file.write_text(part, encoding="utf-8")
        results.append(part)

    result = "\n\n".join(results)

    print("[MARKDOWN]", len(result), "characters")

    # ChatGPT'nin atladigi resimleri sona ekle
    images = re.findall(r"!\[([^\]]*)\]\((https?://[^\s)]+)", source_markdown)
    missing = {src: alt for alt, src in images if src not in result}

    if missing:
        result += "\n\n## Images\n\n" + "\n\n".join(
            f"![{alt}]({src})" for src, alt in missing.items()
        )
        print("[IMAGES] Eksik resim eklendi:", len(missing))

    # Save immediately
    save_markdown(filename, result)

    print("[DONE]", title)

    return "success"


# =====================================================
# MAIN
# =====================================================

def main():

    items = load_urls()

    total = len(items)

    success = 0
    skipped = 0
    errors = 0

    print("=" * 60)
    print("TOWNSHIP MARKET - CHATGPT MARKDOWN GENERATOR")
    print("=" * 60)

    print("Pages:", total)
    print("Output:", OUTPUT_DIR)

    with sync_playwright() as p:

        # Oturum bu klasorde saklanir, her seferinde giris gerekmez
        def open_browser():
            return p.chromium.launch_persistent_context(
                PROFILE_DIR,
                headless=False
            )

        if not Path(PROFILE_DIR).exists():
            context = open_browser()
            context.pages[0].goto(BROWSER_URL)
            input("[LOGIN] ChatGPT'ye giris yap, sonra ENTER: ")
            context.close()

        for index, item in enumerate(items, 1):

            url = item.get("href") or item.get("url")

            title = item.get("title") or item.get("text") or "Untitled"

            output_file = OUTPUT_DIR / (safe_filename(url or "") + ".md")

            if url and SKIP_EXISTING and output_file.exists():
                print("[SKIP] Existing file:", output_file)
                skipped += 1
                continue

            context = None

            try:

                context = open_browser()
                page = context.pages[0]
                page.set_default_timeout(60000)

                result = process_page(page, item, index, total)

                if result == "success":
                    success += 1

                elif result == "skipped":
                    skipped += 1

            except Exception as e:

                errors += 1

                print("[ERROR]", str(e))

                save_error(url, title, e)

                try:
                    context.pages[0].screenshot(path=f"error_{index}.png")
                except Exception:
                    pass

            finally:

                if context:
                    context.close()
                    print("[BROWSER] Kapatildi")

            print("\n[PROGRESS]")
            print("Success:", success)
            print("Skipped:", skipped)
            print("Errors:", errors)
            print("Remaining:", total - index)

        print("\n" + "=" * 60)
        print("ALL PAGES COMPLETED")
        print("=" * 60)

        print("Success:", success)
        print("Skipped:", skipped)
        print("Errors:", errors)


if __name__ == "__main__":
    main()