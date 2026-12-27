#!/usr/bin/env python3
"""Stitch HTML -> @my/ui (Core/Common/Landing) bileşenleri.

Dönüşüm kural tabanlıdır (AI yok). Yalnızca HTML'deki özel <script> davranışları varsa
yerel Ollama modeline küçük bir soru sorulur ve cevap <html>.stitch.json'a kaydedilir.

  python3 stitch2tamagui.py --repo .                         # design/* altındaki TÜM sayfalar
  python3 stitch2tamagui.py design/* --repo .                # aynısı
  python3 stitch2tamagui.py design/code.html                 # tek sayfa, ./stitch-out altına
  python3 stitch2tamagui.py design/code.html --repo .        # repoya yazar (.bak yedekli)
  python3 stitch2tamagui.py design/code.html --repo . --no-ai
Klasör ve rota adı <title> içindeki son '/' sonrasından alınır.
Header/Footer asla üretilmez. Yalnızca Python 3.8+ standart kütüphanesi gerekir.
"""
import argparse, base64, hashlib, json, os, re, shutil, sys, unicodedata, urllib.request, uuid, zipfile
from html import unescape
from urllib.parse import unquote
from html.parser import HTMLParser
from pathlib import Path

# Sık görülen Türkçe section id'leri -> projedeki İngilizce dosya adları (genel sözlük)
ALIASES = {
    'nasil-calisir': 'how-it-works', 'sss': 'faq', 'sikca-sorulan-sorular': 'faq',
    'guvenlik': 'security', 'indir': 'download', 'masaustu-indir': 'download',
    'kolay-baglanti': 'connect-game', 'fiyatlar': 'pricing', 'paketler': 'packages',
    'ozellikler': 'features', 'hakkimizda': 'about', 'iletisim': 'contact', 'yorumlar': 'reviews',
}

# Türkçe HTML kimlikleri ve başlıkları dosya/route adlarına taşınırken İngilizceleştirilir.
# Görünen metinlere (TEXTS ve HTML içerikleri) kesinlikle uygulanmaz.
TR_PHRASES = {
    'ana sayfa': 'home', 'anasayfa': 'home', 'trend kategoriler': 'trending-categories',
    'trend kategorileri': 'trending-categories', 'öne çıkanlar': 'featured',
    'öne çıkan': 'featured', 'nasıl çalışır': 'how-it-works',
    'sıkça sorulan sorular': 'frequently-asked-questions',
    'sikca sorulan sorular': 'frequently-asked-questions',
    'bize ulaşın': 'contact-us', 'bizimle iletişime geçin': 'contact-us',
    'hakkımızda': 'about-us', 'oyuna bağlan': 'connect-game',
    'oyun bağlantısı': 'game-connection', 'kolay bağlantı': 'easy-connection',
    'paketler ve fiyatlar': 'plans-and-pricing', 'kullanım şartları': 'terms-of-use',
    'gizlilik politikası': 'privacy-policy', 'yardım merkezi': 'help-center',
    'müşteri yorumları': 'customer-reviews', 'kullanıcı yorumları': 'user-reviews',
    'indirme': 'download', 'indir': 'download', 'özellikler': 'features',
    'fiyatlar': 'pricing', 'paketler': 'plans', 'güvenlik': 'security',
    'hakkımızda': 'about-us', 'iletişim': 'contact', 'yorumlar': 'reviews',
    'sss': 'faq', 'anasayfa': 'home', 'başlangıç': 'getting-started',
}
TR_WORDS = {
    'ana': 'home', 'sayfa': 'page', 'trend': 'trending', 'kategori': 'category',
    'kategoriler': 'categories', 'kategorisi': 'category', 'kategorileri': 'categories',
    'öne': 'featured', 'çıkan': 'featured', 'cikan': 'featured', 'hakkimizda': 'about',
    'hakkımızda': 'about', 'iletisim': 'contact', 'iletişim': 'contact',
    'nasil': 'how', 'nasıl': 'how', 'calisir': 'works', 'çalışır': 'works',
    'sss': 'faq', 'sikca': 'frequently', 'sıkça': 'frequently', 'sorulan': 'asked',
    'sorular': 'questions', 'guvenlik': 'security', 'güvenlik': 'security',
    'indir': 'download', 'indirme': 'download', 'masaustu': 'desktop', 'masaüstü': 'desktop',
    'kolay': 'easy', 'baglanti': 'connection', 'bağlantı': 'connection',
    'fiyatlar': 'pricing', 'fiyat': 'price', 'paketler': 'plans', 'paket': 'plan',
    'ozellikler': 'features', 'özellikler': 'features', 'yorumlar': 'reviews',
    'yorum': 'review', 'iletisim': 'contact', 'ilet': 'contact', 'hizmetler': 'services',
    'urunler': 'products', 'ürünler': 'products', 'urun': 'product', 'ürün': 'product',
    'kayit': 'sign-up', 'kayıt': 'sign-up', 'giris': 'login', 'giriş': 'login',
    'hesap': 'account', 'profil': 'profile', 'ayarlar': 'settings', 'destek': 'support',
    'yardim': 'help', 'yardım': 'help', 'baslangic': 'getting-started',
    'başlangıç': 'getting-started', 'iletisim': 'contact', 'ulasin': 'contact',
    'ulaşın': 'contact', 'kullanim': 'usage', 'kullanım': 'usage',
    'gizlilik': 'privacy', 'politikasi': 'policy', 'politikası': 'policy',
    'sartlari': 'terms', 'şartları': 'terms', 'merkezi': 'center', 'merkez': 'center',
    'musteri': 'customer', 'müşteri': 'customer', 'kullanici': 'user', 'kullanıcı': 'user',
    'etkinlikler': 'events', 'haberler': 'news', 'blog': 'blog', 'sss': 'faq',
}

def english_slug(value):
    """Türkçe başlık/ID değerini İngilizce dosya ve URL slug'ına dönüştürür."""
    normalized = unescape(str(value or '')).strip().lower()
    normalized = re.sub(r'[-_/]+', ' ', normalized)
    normalized = re.sub(r'[^\w\s-]', ' ', normalized, flags=re.UNICODE)
    normalized = ' '.join(normalized.split())
    if normalized in TR_PHRASES:
        return TR_PHRASES[normalized]
    # Önce Türkçe kelimeleri çevir, bilinmeyen/İngilizce kelimeleri koru.
    words = []
    for word in normalized.split():
        translated = TR_WORDS.get(word, word)
        words.extend(translated.split('-'))
    result = slug('-'.join(words))
    return result or 'section'


# <html>.stitch.json ve (gerekirse) yerel AI tarafından doldurulur
NAMES, CHOICES, SHOW_WHEN, TEXTS, SPLIT = {}, {}, {}, {}, set()

VARIANTS = ('display-lg headline-lg headline-md title-lg title-md body-lg body-md '
            'label-lg label-md label-sm mono-md').split()
TONES = re.compile(r'^text-((?:light-|dark-)?(?:on-[a-z-]+|primary|secondary|tertiary|error)'
                   r'(?:-container)?|info|success|warning)$')
INLINE = {'strong', 'b', 'em', 'a', 'br', '#text'}
VOID = {'img', 'br', 'meta', 'link', 'input', 'hr', 'source'}


class Node:
    def __init__(self, tag, attrs=None, text=''):
        # değersiz özellik (<img alt>) None gelir; boş metne çevrilir
        self.tag, self.text, self.kids = tag, text, []
        self.attrs = {k: v or '' for k, v in (attrs or [])}

    @property
    def cls(self):
        return (self.attrs.get('class') or '').split()

    @property
    def els(self):
        return [k for k in self.kids if k.tag != '#text']

    def walk(self):
        yield self
        for k in self.kids:
            yield from k.walk()


class Tree(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node('#root')
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs)
        self.stack[-1].kids.append(n)
        if tag not in VOID:
            self.stack.append(n)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        if data.strip() or ' ' in data:
            self.stack[-1].kids.append(Node('#text', text=data))


def slug(s):
    s = s.translate(str.maketrans('çğıöşüÇĞİÖŞÜ', 'cgiosuCGIOSU'))
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-') or 'gorsel'


def pascal(s):
    return ''.join(p.capitalize() for p in slug(s).split('-'))


def q(s):
    """Biome uyumlu JS string (tek tırnak; metinde ' varsa çift tırnak)."""
    s = s.replace('\\', '\\\\').replace('\n', '\\n')
    return f'"{s}"' if "'" in s and '"' not in s else "'" + s.replace("'", "\\'") + "'"


def ts(v):
    if isinstance(v, bool):
        return 'true' if v else 'false'
    if isinstance(v, str):
        return q(v)
    if isinstance(v, list):
        return '[' + ', '.join(ts(x) for x in v) + ']'
    return '{ ' + ', '.join(f'{k}: {ts(x)}' for k, x in v.items()) + ' }'


def strip_theme(c):
    return re.sub(r'(?<=-)(light|dark)-', '', c)


SPACING = {}  # HTML'deki tailwind.config spacing adları -> px değeri
SPACE_CLASS = re.compile(
    r'^((?:[a-z0-9-]+:)*)(-?)((?:p|m)[trblxy]?|gap(?:-[xy])?|space-[xy]|top|right|bottom|left|'
    r'inset(?:-[xy])?)-([a-z0-9.-]+)$')


def read_spacing(source):
    block = re.search(r'\bspacing\s*:\s*\{(.*?)\}', source, re.S)
    pairs = re.findall(r"""['"]?([\w-]+)['"]?\s*:\s*['"]([\d.]+(?:px|rem))['"]""",
                       block.group(1) if block else '')
    return dict(pairs)


def exact_spacing(c):
    """px-5 -> px-[20px], p-gutter-lg -> p-[24px]: proje token'larından bağımsız."""
    m = SPACE_CLASS.match(c)
    if not m:
        return c
    variant, sign, prop, value = m.groups()
    if value in SPACING:
        size = SPACING[value]
    elif re.fullmatch(r'\d+(\.\d+)?', value):
        size = f'{float(value) * 4:g}px'  # Tailwind ölçeği: 1 birim = 4px
    elif value == 'px':
        size = '1px'
    else:
        return c  # auto, full vb.
    return f'{variant}{sign}{prop}-[{size}]'


def split_style(classes, inherited):
    """Sınıfları ayırır: (kutu sınıfları, tipografi {v,tone,extra})."""
    box, typo = [], dict(inherited)
    responsive = [m.group(1) for m in (re.match(r'(?:sm|md|lg|xl):text-(.+)$', c) for c in classes)
                  if m and m.group(1) in VARIANTS]
    if responsive:  # Core.T tek varyant alır: geniş ekran varyantı kullanılır
        classes = [c for c in classes if not re.match(
            r'((sm|md|lg|xl):)?text-(%s)(-mobile)?$' % '|'.join(VARIANTS), c)]
        classes.append('text-' + responsive[-1])
    for c in classes:
        m = TONES.match(c)
        if c.startswith('text-') and c[5:] in VARIANTS:
            typo['v'] = 'mono' if c == 'text-mono-md' else c[5:]
        elif m:
            typo['tone'] = re.sub(r'^(light|dark)-', '', m.group(1))
        elif c == 'font-mono':
            typo['mono'] = True
        elif re.match(r'^font-(display|headline|title|body|label)$', c) \
                or c == 'material-symbols-outlined':
            continue
        elif re.match(r'^(tracking-|leading-|font-|tabular-|underline)', c):
            typo['extra'] = typo.get('extra', '') + ' ' + c
        else:
            if not c.startswith('faq-'):
                box.append(exact_spacing(strip_theme(c)))
    if 'mx-auto' in box and any(c.startswith('max-w-') for c in box) and 'w-full' not in box:
        box.append('w-full')
    if typo.get('v') and typo.get('extra'):
        typo['extra'] = ' '.join(c for c in typo['extra'].split() if not c.startswith('leading-'))
    if 'flex' in box or 'inline-flex' in box:
        if not any(c in ('flex-col', 'flex-row') for c in box):
            box.append('flex-row')
    return [('flex' if c == 'inline-flex' else c) for c in box], typo


class Emitter:
    def __init__(self, ctx):
        self.ctx, self.slots = ctx, []

    def slot(self, kind, value):
        self.slots.append((kind, value))
        return f'\x00{len(self.slots) - 1}\x00'

    def cls(self, box):
        return f' className=\x01{self.slot("cls", " ".join(box))}' if box else ''

    def typo(self, t):
        out = ''
        v = 'mono' if t.get('mono') else t.get('v')
        if v:
            out += f' v=\x01{self.slot("v", v)}'
        if t.get('tone'):
            out += f' tone=\x01{self.slot("tone", t["tone"])}'
        return out

    def segments(self, n):
        segs = []
        for k in n.kids:
            if k.tag == '#text':
                segs.append({'t': k.text})
                continue
            if k.tag == 'br':
                segs.append({'t': '\u2028'})
                continue
            for s in self.segments(k):
                if k.tag in ('strong', 'b'):
                    s['bold'] = True
                if k.tag == 'a':
                    s['href'] = k.attrs.get('href', '')
                segs.append(s)
        return segs

    def rich(self, n):
        segs = self.segments(n)
        for s in segs:
            s['t'] = re.sub(r'[ \t\r\n]+', ' ', s['t'])
        if segs:
            segs[0]['t'] = segs[0]['t'].lstrip()
            segs[-1]['t'] = segs[-1]['t'].rstrip()
        segs = [s for s in segs if s['t']]
        for i, s in enumerate(segs):  # satır sonu çevresindeki boşluklar atılır
            if s['t'] == '\u2028':
                if i:
                    segs[i - 1]['t'] = segs[i - 1]['t'].rstrip()
                if i + 1 < len(segs):
                    segs[i + 1]['t'] = segs[i + 1]['t'].lstrip()
        for s in segs:
            s['t'] = s['t'].replace('\u2028', '\n')
        if n.attrs.get('id') in TEXTS:
            return TEXTS[n.attrs['id']]
        if all(set(s) == {'t'} for s in segs):
            return ''.join(s['t'] for s in segs)
        return segs

    def press(self, n):
        a, href = n.attrs, n.attrs.get('href', '')
        if a.get('id') in CHOICES:
            val, target = CHOICES[a['id']]
            self.ctx.add('choice')
            return (f" aria-pressed={{choice === '{val}'}}"
                    f" onPress={{() => select('{val}', '{target}')}}")
        if 'data-download-app' in a:
            self.ctx.add('download')
            return f' onPress={{() => download({q(a["data-download-app"])})}}'
        if href.startswith('#'):
            self.ctx.add('goTo')
            return f' onPress={{() => goTo(\x02{self.slot("to", href[1:])})}}'
        if href.startswith('http'):
            self.ctx.add('Linking')
            return f' onPress={{() => Linking.openURL(\x02{self.slot("url", href)})}}'
        if n.tag == 'button' and 'aria-expanded' not in a:
            label = ' '.join(''.join(x.text for x in n.walk()).split())[:40]
            self.ctx.warn(f'Davranışı olmayan buton: {a.get("id") or label}')
        return ''

    def node(self, n, inh, extract=True):
        a = n.attrs
        nid = a.get('id')
        if extract and self.ctx.should_split(n):
            name, call = self.ctx.part(n, inh)
            self.parts = True
            tag = f'<{name}{call} />'
            return f"{{choice === '{SHOW_WHEN[nid]}' && {tag}}}" if nid in SHOW_WHEN else tag
        if n.tag == 'img':
            box, _ = split_style(n.cls, {})
            src = self.ctx.image(a.get('src', ''), a.get('alt', ''))
            return (f'<Image src=\x01{self.slot("src", src)} '
                    f'alt=\x01{self.slot("alt", a.get("alt", ""))}{self.cls(box)} />')
        if n.tag in ('input', 'textarea'):
            box, _ = split_style(n.cls, {})
            comp = 'Input' if n.tag == 'input' else 'TextArea'
            self.ctx.add(comp)
            hint = a.get('placeholder', '')
            return f'<{comp}{self.cls(box)} placeholder=\x01{self.slot("ph", hint)} />'
        if n.tag == 'select':
            self.ctx.warn('<select> otomatik çevrilmiyor; elle ekleyin.')
            return '<Core.View />'
        box, typo = split_style(n.cls, inh)
        # HTML'de yan yana öğeler daralabilir (flex-shrink: 1); Tamagui View'da varsayılan 0.
        # Eklenmezse uzun metinler alt satıra geçmeden komşu sütuna taşar.
        parent_row = typo.pop('_row', False)
        fixed = any(re.match(r'((flex-)?shrink(-0)?|flex-1|flex-none|w-.+)$', c) for c in box)
        if (parent_row and not fixed and n.tag not in ('img', 'input')
                and 'material-symbols-outlined' not in n.cls
                and any(x.text.strip() for x in n.walk())):
            box += ['shrink', 'min-w-0']
        typo['_row'] = 'grid' in box or any(c.split(':')[-1] == 'flex-row' for c in box)
        if 'material-symbols-outlined' in n.cls:
            name = ''.join(k.text for k in n.kids).strip()
            size = {'title-lg': 22, 'title-md': 20}.get(
                next((c[5:] for c in n.cls if c[5:] in VARIANTS), ''), 20)
            extra = [c for c in box if c != 'flex-row']
            icon = (f'<Core.Icon name=\x01{self.slot("icon", name)} size={{{size}}} '
                    f'color=\x01{self.slot("color", typo.get("tone", "on-surface"))} />')
            return f'<Core.View{self.cls(extra)}>{icon}</Core.View>' if extra else icon

        pressable = n.tag in ('a', 'button')
        textual = all(k.tag in INLINE for k in n.kids) and any(
            x.text.strip() for x in n.walk())
        layout = any(c in ('flex', 'grid') for c in box)
        if textual and not pressable and not layout:
            typo['extra'] = typo.get('extra', '')
            head = ''
            if re.match(r'h[1-6]$', n.tag):
                head = ('{/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}\n'
                        f'<Core.T role="heading" aria-level={{{n.tag[1]}}}')
            attrs = self.typo(typo) + self.cls(box + typo['extra'].split())
            content = self.rich(n)
            self.ctx.add('Rich') if isinstance(content, list) else None
            text = self.slot('rich' if isinstance(content, list) else 'text', content)
            child = f'<Rich value=\x01{text} />' if isinstance(content, list) else text
            return (head or '<Core.T') + f'{attrs}>{child}</Core.T>'

        kids = []
        if textual and not n.els:  # flex kutusu içinde düz metin / rozet
            content = self.rich(n)
            kids = [f'<Core.T{self.typo(typo)}>{self.slot("text", content)}</Core.T>']
        else:
            elements = iter(self.group(n.els, typo))
            run = []  # sıradaki element listesi; metinler özgün konumunda kalır
            for k in n.kids + [Node('#end')]:
                if k.tag == '#text' and not k.text.strip():
                    continue
                if k.tag == '#text':
                    kids.append(f'<Core.T{self.typo(typo)}>'
                                f'{self.slot("text", " ".join(k.text.split()))}</Core.T>')
                elif k.tag != '#end':
                    chunk = next(elements, None)
                    if chunk is not None:
                        kids.append(chunk)
        tag = 'Core.Pressable' if pressable else 'Core.View'
        attrs = self.cls(box)
        if nid in CHOICES:
            val = CHOICES[nid][0]
            attrs = (f" className={{choice === '{val}' ? "
                     f"{q(' '.join(box) + ' ring-2 ring-primary ring-offset-2')} : "
                     f"{q(' '.join(box))}}}")
        if pressable:
            attrs += self.press(n)
        if nid and not pressable:
            attrs += f' id=\x01{self.slot("id", nid)}'
        if a.get('role') == 'alert':
            attrs += ' role="alert"'
        body = '\n'.join(k for k in kids if k)
        out = f'<{tag}{attrs}>\n{body}\n</{tag}>' if body else f'<{tag}{attrs} />'
        if nid in SHOW_WHEN and extract:
            out = f"{{choice === '{SHOW_WHEN[nid]}' && (\n{out}\n)}}"
        return out

    def group(self, els, inh):
        """Aynı şablona sahip >=3 kardeşi veri + alt bileşene çevirir."""
        out, i = [], 0
        if isinstance(self.ctx, Probe):  # tekrar karşılaştırmasında iç içe gruplama yapılmaz
            return [self.accordion(x, inh) if is_accordion(x) else self.node(x, inh, False) for x in els]
        while i < len(els):
            acc = is_accordion(els[i])
            tpl, rows, j = None, [], i
            while j < len(els) and is_accordion(els[j]) == acc:
                e = Emitter(Probe(self.ctx))
                code = e.accordion(els[j], inh) if acc else e.node(els[j], inh, False)
                kinds = [k for k, _ in e.slots]
                # metin ve zengin metin aynı yuvada buluşabilir
                norm = re.sub(r'<Rich value=\x01(\x00\d+\x00) />', r'\1', code)
                if tpl is None:
                    tpl, tkinds = norm, kinds
                elif norm != tpl or len(kinds) != len(tkinds):
                    break
                rows.append(e.slots)
                j += 1
            if len(rows) >= (2 if acc else 3):
                out.append(self.ctx.repeat(tpl, rows, els[i]))
                out += [''] * (j - i - 1)
                i = j
            else:
                out.append(self.accordion(els[i], inh) if acc else self.node(els[i], inh))
                i += 1
        return out

    def accordion(self, n, inh):
        head, panel = n.els
        label = next(k for k in head.els if 'material-symbols-outlined' not in k.cls)
        hbox, htypo = split_style(head.cls, inh)
        pbox, ptypo = split_style(panel.cls, inh)
        _, ltypo = split_style(label.cls, htypo)
        self.ctx.add('accordion')
        opened = self.slot('open', head.attrs.get('aria-expanded') == 'true')
        lt = self.typo(ltypo)
        question = self.slot('text', self.rich(label))
        pt = self.typo(ptypo)
        answer = self.slot('text', self.rich(panel))
        return (f'<Core.View>\n<Core.Pressable{self.cls(hbox)} aria-expanded={{open}} '
                'onPress={() => setOpen(!open)}>\n'
                f'<Core.T{lt}>{question}</Core.T>\n'
                "<Core.Icon name={open ? 'remove' : 'add'} size={20} color=\"on-surface-variant\" />\n"
                f'</Core.Pressable>\n{{open && (\n<Core.View{self.cls(pbox)}>\n'
                f'<Core.T{pt}>{answer}</Core.T>\n</Core.View>\n)}}\n'
                f'<Core.View className="hidden" data-default-open=\x01{opened} />\n</Core.View>')


def is_accordion(n):
    if len(n.els) != 2 or 'aria-expanded' not in n.els[0].attrs:
        return False
    return any('material-symbols-outlined' not in k.cls for k in n.els[0].els)


def weight(n):
    """Biçimlendirilmiş satır sayısının kaba tahmini; tekrar eden kardeşler bir kez sayılır."""
    seen, total = set(), 7 if n.tag != '#text' else 0
    for k in n.els:
        shape = tuple(x.tag for x in k.walk())
        total += 1 if shape in seen else weight(k)
        seen.add(shape)
    return total


def fill(code, slots, values=None):
    """Yuvaları sabit değerle veya item.<prop> ifadesiyle doldurur."""
    values = values or {}

    def attr(m):
        i = int(m.group(1))
        if i in values:
            return '={' + values[i] + '}'
        v = slots[i][1]
        return '={' + ts(v) + '}' if not isinstance(v, str) or re.search(r'["\n\\]', v) \
            else f'="{v}"'

    def child(m):
        i = int(m.group(1))
        return '{' + values.get(i, ts(slots[i][1])) + '}'

    code = re.sub(r'=\x01\x00(\d+)\x00', attr, code)
    code = re.sub(r'\x02\x00(\d+)\x00',
                  lambda m: values.get(int(m.group(1)), ts(slots[int(m.group(1))][1])), code)
    return re.sub(r'\x00(\d+)\x00', child, code)


class Probe:
    """Tekrar tespiti sırasında yan etkisiz bağlam."""
    def __init__(self, real):
        self.real, self.flags = real, set()

    def add(self, f):
        self.flags.add(f)

    def warn(self, msg):
        pass

    def should_split(self, n):
        return False

    def image(self, *a):
        return self.real.image(*a)

    def part(self, *a):
        raise RuntimeError('tekrar eden blok içinde ayrı parça desteklenmiyor')


class File:
    def __init__(self, gen, stem, name):
        self.gen, self.stem, self.name = gen, stem, name
        self.flags, self.locals, self.data, self.external = set(), [], [], False
        self.root = None

    def add(self, f):
        self.flags.add(f)

    def image(self, src, alt):
        return self.gen.image(src, alt)

    def warn(self, msg):
        if msg not in self.gen.warnings:
            self.gen.warnings.append(msg)

    def should_split(self, n):
        ids = {x.attrs.get('id') for x in n.walk()}
        stateful = (ids - {n.attrs.get('id')}) & (set(CHOICES) | set(SHOW_WHEN))
        if stateful or n is self.root or len(list(n.walk())) <= 12:
            return False
        if n.attrs.get('id') in SPLIT or n.attrs.get('id') in SHOW_WHEN:
            return True
        return weight(self.root) > 130 and 45 < weight(n) <= 130

    def part(self, node, inh):
        heading = next((x for x in node.walk() if re.match(r'h[1-6]$', x.tag)), None)
        title = ''.join(x.text for x in heading.walk()) if heading else ''
        self.parts = getattr(self, 'parts', 0) + 1
        key = node.attrs.get('id') or '-'.join(english_slug(title).split('-')[:3]) if title \
            else node.attrs.get('id') or f'part-{self.parts}'
        stem = f'{self.stem}-{english_slug(key)}'
        name = self.name + pascal(key)
        f = File(self.gen, stem, name)
        f.root = node
        e = Emitter(f)
        body = fill(e.node(node, inh, False), e.slots)
        call = ''
        if 'download(' in body:  # durum üst bileşende kalır, fonksiyon prop olarak iner
            self.add('download')
            f.external = True
            call += ' download={download}'
        if 'goTo(' in body:
            self.add('goTo')
            call += ' goTo={goTo}'
        self.gen.write_component(f, body)
        self.locals.append(f"import {{ {name} }} from './{stem}'")
        return name, call

    def repeat(self, tpl, rows, node):
        # tekrar eden bloktaki bayrakları (goTo, Linking...) asıl dosyaya aktar
        for x in node.walk():
            href = x.attrs.get('href', '')
            if href.startswith('#'):
                self.add('goTo')
            if href.startswith('http'):
                self.add('Linking')
        acc = is_accordion(node)
        if acc:
            self.add('accordion')
        n = len(self.data) + 1
        item = f'{self.name}Item{n if n > 1 else ""}'
        const = f'{slug(self.stem).upper().replace("-", "_")}_ITEMS{"_" + str(n) if n > 1 else ""}'
        values, props = {}, {}
        for i, (kind, first) in enumerate(rows[0]):
            col = [r[i][1] for r in rows]
            if any(c != first for c in col) or kind == 'open':
                key = kind
                if kind in ('text', 'rich'):
                    var = re.findall(r'<Core\.T[^>]*? v=\x01\x00(\d+)\x00[^\n]*?\x00%d\x00' % i, tpl)
                    var = rows[0][int(var[-1])][1] if var else ''
                    key = {'title': 'title', 'headline': 'title', 'body': 'description',
                           'mono': 'step'}.get(var.split('-')[0], 'label')
                k = 2
                base = key
                while key in props:
                    key, k = f'{base}{k}', k + 1
                props[key] = (kind, col)
                values[i] = f'item.{key}'
                if any(isinstance(c, list) for c in col):
                    self.add('Rich')
                    tpl = tpl.replace(f'\x00{i}\x00', f'<Rich value=\x01\x00{i}\x00 />')
        rich = [i for i, (k, v) in enumerate(rows[0]) if i not in values and isinstance(v, list)]
        for i in rich:
            tpl = tpl.replace(f'\x00{i}\x00', f'<Rich value=\x01\x00{i}\x00 />')
        body = fill(tpl, rows[0], values)
        state = ''
        if acc:
            body = re.sub(r'\n?<Core.View className="hidden" data-default-open=\{item\.open\} />',
                          '', body)
            state = '  const [open, setOpen] = useState(item.open)\n'
        if 'goTo(' in body:
            sig = f'{{ item, goTo }}: {{ item: (typeof {const})[number]; goTo: (id: string) => void }}'
            call = ' goTo={goTo}'
        else:
            sig, call = f'{{ item }}: {{ item: (typeof {const})[number] }}', ''
        self.locals.append(f'function {item}({sig}) {{\n{state}  return (\n{body}\n  )\n}}')
        data = [{k: v[1][r] for k, v in props.items()} for r in range(len(rows))]
        types = []
        for k, (kind, col) in props.items():
            t = {'open': 'boolean', 'icon': "IconProps['name']", 'color': 'IconColor',
                 'tone': 'Tone', 'v': 'TypographyVariant'}.get(kind)
            if not t:
                t = 'RichValue' if any(isinstance(c, list) for c in col) else 'string'
            types.append(f'{k}: {t}')
        self.data.append(const)
        self.gen.content.append(
            f'export const {const}: {{ {"; ".join(types)} }}[] = [\n'
            + ''.join(f'  {ts(d)},\n' for d in data) + ']\n')
        key = next((k for k, (kind, col) in props.items()
                    if len({str(c) for c in col}) == len(col)), None)
        keyexpr = f'String(item.{key})' if key else 'index'
        args = 'item' if key else 'item, index'
        return f'{{{const}.map(({args}) => (\n<{item} key={{{keyexpr}}} item={{item}}{call} />\n))}}'


def indent(code, base=4):
    out, depth, opening = [], 0, False
    for raw in code.split('\n'):
        line = raw.strip()
        if not line:
            continue
        closer = line.startswith(('</', ')}', '))'))
        if closer:
            depth -= 1
        out.append(' ' * (base + 2 * depth) + line)
        opens = (line.startswith('<') and not closer and not line.endswith('/>')
                 and '</' not in line and line.endswith('>')) or line.endswith('(')
        if opens:
            depth += 1
    return '\n'.join(out)


def feature_name(html_path, override=None):
    """Klasör adı: <title> içindeki son '/' işaretinden sonrası."""
    raw = override
    if not raw:
        m = re.search(r'<title[^>]*>(.*?)</title>', html_path.read_text(encoding='utf-8'),
                      re.S | re.I)
        title = unescape(m.group(1)).strip().rstrip('/ ') if m else ''
        if '/' in title:
            raw = title.rsplit('/', 1)[1]
        else:  # "/" yoksa son ayraçtan (— – | :) sonrası, o da yoksa başlığın tamamı
            raw = re.split(r'\s+[—–|:-]\s+|\s*[—–|]\s*', title)[-1]
            raw = '-'.join(english_slug(raw).split('-')[:6]) if raw else ''
        if not raw:
            sys.exit('<title> boş veya yok; --feature <ad> verin.')
    if not re.search(r'[^\W_]', raw):
        sys.exit(f'Geçersiz klasör adı: "{raw}"')
    name = english_slug(raw)
    if name in ('core', 'common') or name[0].isdigit():
        name = 'page-' + name
    return name


class Generator:
    def __init__(self, html, out, feature):
        self.html, self.out = html, out
        self.feature, self.ns = feature, pascal(feature)
        self.ui = out / 'clients/packages/ui/src/components' / feature
        self.app = out / 'clients/packages/app/features' / feature
        self.public = out / 'clients/apps/next/public/icons'
        self.content, self.written, self.images, self.warnings = [], [], {}, []
        self.missing = []

    def write(self, path, text):
        path.parent.mkdir(parents=True, exist_ok=True)
        if path.exists() and path.read_text(encoding='utf-8') != text:
            backup, n = path.with_name(path.name + '.bak'), 2
            while backup.exists():
                backup, n = path.with_name(f'{path.name}.bak{n}'), n + 1
            shutil.copy2(path, backup)
        path.write_text(text, encoding='utf-8')
        self.written.append(path)

    def keep(self, data, name):
        """public/icons altına GUID adıyla kopyalar."""
        guid = uuid.uuid5(uuid.NAMESPACE_URL, hashlib.sha256(data).hexdigest())
        target = self.public / f'{guid}{Path(name).suffix.lower()}'
        self.public.mkdir(parents=True, exist_ok=True)
        if not target.exists():
            target.write_bytes(data)
        return f'/icons/{target.name}'

    def image(self, src, alt):
        if src in self.images:
            return self.images[src]
        m = re.match(r'data:image/([\w+.-]+);base64,(.*)', src, re.S)
        local = self.html.parent / unquote(src)
        if m:
            ext = {'jpeg': 'jpg', 'svg+xml': 'svg'}.get(m.group(1), m.group(1))
            url = self.keep(base64.b64decode(m.group(2)), f'{slug(alt)}.{ext}')
        elif src.startswith(('http:', 'https:', '/icons/')):
            return src
        elif local.is_file():
            url = self.keep(local.read_bytes(), local.name)
        else:
            url = f'/icons/{Path(src).name}'
            self.warnings.append(f'Görsel bulunamadı: {src} -> public{url} elle eklenmeli')
        self.images[src] = url
        return url

    def copy_folder(self):
        """HTML yanındaki images/ klasörünün tamamını kopyalar (asıllar silinmez)."""
        for local in sorted((self.html.parent / 'images').glob('*')):
            if local.is_file() and not local.name.startswith('.'):
                src = f'images/{local.name}'
                self.images[src] = self.keep(local.read_bytes(), local.name)

    def write_component(self, f, body):
        everything = '\n'.join(f.locals) + body
        react = [h for h in ('useRef', 'useState') if h + '(' in everything
                 or ('download' in f.flags and not f.external)
                 or (h == 'useState' and 'select(' in everything)]
        ui = [n for n in ('Common', 'Core', 'Image')
              if (n == 'Image' and '<Image' in everything)
              or (n == 'Core' and 'Core.' in everything)
              or (n == 'Common' and 'download' in f.flags and not f.external)]
        head = ["'use client'", '']
        types = [t for t in ('IconColor', 'IconProps') if False]
        if 'Common' in ui:
            head.append("import * as Common from '../common'")
        if 'Core' in ui:
            head.append("import * as Core from '../core'")
        if 'Image' in ui:
            head.append("import { Image } from 'tamagui'")
        if react:
            head.append(f"import {{ {', '.join(react)} }} from 'react'")
        if 'Linking.' in everything:
            head.append("import { Linking } from 'react-native'")
        if f.data:
            head.append(f"import {{ {', '.join(f.data)} }} from './content.generated'")
        if '<Rich' in everything:
            head.append("import { Rich } from './rich'")
        for comp in ('Input', 'TextArea'):
            if f'<{comp}' in everything:
                head.append(f"import {{ {comp} }} from 'tamagui'")
        head += [x for x in f.locals if x.startswith('import')]
        local = [x for x in f.locals if not x.startswith('import')]
        hooks, after = [], ''
        if 'select(' in body:
            f.add('goTo')
            hooks.append("  const [choice, setChoice] = useState<string | null>(null)\n"
                         "  const select = (value: string, target: string) => {\n"
                         '    setChoice(value)\n'
                         '    if (target) requestAnimationFrame(() => goTo(target))\n  }')
        if 'download' in f.flags and not f.external:
            hooks.append("  const [file, setFile] = useState<string | null>(null)\n"
                         '  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)\n'
                         '  const download = (name: string) => {\n'
                         '    clearTimeout(timer.current)\n    setFile(name)\n'
                         '    timer.current = setTimeout(() => setFile(null), 3000)\n  }')
            after = '\n<Common.Toast file={file} />'
        if after:
            body = f'<Core.View>\n{body}{after}\n</Core.View>'
        if f.external:
            props = '{ download }: { download: (name: string) => void }'
        else:
            props = '{ goTo }: { goTo: (id: string) => void }' if 'goTo' in f.flags else ''
        state = '\n'.join(hooks) + '\n\n' if hooks else ''
        fn = (f'export function {f.name}({props}) {{\n{state}  return (\n'
              f'{indent(body)}\n  )\n}}\n')
        local = [re.sub(r'return \(\n(.*)\n  \)\n\}$',
                        lambda m: 'return (\n' + indent(m.group(1)) + '\n  )\n}', x, flags=re.S)
                 for x in local]
        text = '\n'.join(head) + '\n\n' + ''.join(x + '\n\n' for x in local) + fn
        self.write(self.ui / f'{f.stem}.tsx', text)

    def svg(self, m):
        data = m.group(0)
        if 'xmlns=' not in data:
            data = data.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"', 1)
        url = self.keep(data.encode(), 'icon.svg')
        cls = re.search(r'<svg[^>]*\sclass="([^"]*)"', data)
        return f'<img src="{url}" alt="" class="{cls.group(1) if cls else ""}">'

    def run(self):
        self.copy_folder()
        source = self.html.read_text(encoding='utf-8')
        source = re.sub(r'<svg\b.*?</svg>', self.svg, source, flags=re.S)
        tree = Tree()
        tree.feed(source)
        main = next((n for n in tree.root.walk() if n.tag == 'main'), None) \
            or next((n for n in tree.root.walk() if n.tag == 'body'), None)
        if not main:
            sys.exit('HTML içinde <main> veya <body> yok.')
        blocks = [k for k in main.els
                  if k.tag not in ('header', 'footer', 'nav', 'script', 'style')
                  and k.attrs.get('role') != 'status' and 'hidden' not in k.attrs]
        # flex-1 kabı ekran yüksekliğine sabitleyip footer'ı içeriğin üstüne bindirir
        self.main_cls = ' '.join(c for c in split_style(main.cls, {})[0]
                                 if c not in ('flex-1', 'grow', 'h-full')) if main.tag == 'main' else ''
        sections, used = [], set()
        for i, sec in enumerate(blocks):
            heading = next((x for x in sec.walk() if re.match(r'h[1-6]$', x.tag)), None)
            title = ''.join(x.text for x in heading.walk()).strip() if heading else ''
            key = sec.attrs.get('id') or ('hero' if i == 0 else
                  '-'.join(english_slug(title).split('-')[:3]) if title else f'section-{i + 1}')
            stem = english_slug(NAMES.get(key) or ALIASES.get(key) or key)
            if stem[0].isdigit():  # TS adı rakamla başlayamaz
                stem = 'section-' + stem
            while stem in used or stem in ('header', 'footer', 'content', 'rich'):
                stem += '-2'
            used.add(stem)
            name = pascal(stem)
            if name in ('Download',):
                name += 'Section'
            f = File(self, stem, name)
            f.root = sec
            e = Emitter(f)
            try:
                code = e.node(sec, {}, False)
                self.write_component(f, fill(code, e.slots))
            except Exception as error:  # bir bölüm bozuksa diğerleri yine üretilsin
                self.missing.append(f'"{key}" bölümü çevrilemedi: {error!r}')
                continue
            sections.append((key, stem, name))
        self.support(sections)
        self.check(blocks)
        self.check_tones()

    def check_tones(self):
        """Core'da tanımlı olmayan ton sessizce koyu yazıya döner; bunu bildir."""
        table = self.out / 'clients/packages/ui/src/components/core/typography.tsx'
        if not table.is_file():
            return
        source = table.read_text(encoding='utf-8')
        used = set()
        for x in self.written:
            if x.suffix in ('.ts', '.tsx'):
                used.update(re.findall(r'''(?:tone=["']|tone: ')([a-z-]+)''',
                                       x.read_text(encoding='utf-8')))
        lost = sorted(t for t in used if f'text-{t}' not in source)
        if lost:
            self.warnings.append(f'{table} içindeki TONE_CLASS tablosuna ekleyin: ' + ', '.join(
                f"'{t}': 'text-{t}'" for t in lost))

    def check(self, blocks):
        """Kaynaktaki her görünür metin üretilen kodda var mı? (bölüm atlanmasın)"""
        output = ' '.join(x.read_text(encoding='utf-8') for x in self.written
                          if x.suffix in ('.ts', '.tsx'))
        output = ' '.join(output.replace('\\', '').split())

        def texts(node):
            if node.tag in ('script', 'style', 'select') or 'hidden' in node.attrs \
                    or node.attrs.get('id') in TEXTS \
                    or any(c.startswith('material-symbols') for c in node.cls):
                return
            if node.tag == '#text':
                yield ' '.join(node.text.split())
            for child in node.kids:
                yield from texts(child)

        lost = [t for block in blocks for t in texts(block)
                if t and t.replace('\\', '') not in output]
        if lost:
            self.missing.append('Kodda bulunamayan metinler:\n    '
                                + '\n    '.join(dict.fromkeys(lost)))

    def support(self, sections):
        self.write(self.ui / 'rich.tsx', RICH)
        body = '\n'.join(self.content)
        types = [t for t in ('IconColor', 'IconProps', 'Tone', 'TypographyVariant') if t in body]
        imports = []
        if types:
            imports.append(f"import type {{ {', '.join(types)} }} from '../core'")
        if 'RichValue' in body:
            imports.append("import type { RichValue } from './rich'")
        self.write(self.ui / 'content.generated.ts', '\n'.join(imports) + '\n\n' + body)

        # index.ts dosyasını append etmek yerine bu HTML'in güncel çıktısından üret.
        # Eski sürüm yalnızca yeni export'ları ekliyordu; HTML'den kaldırılan bir
        # section'ın .tsx dosyası ve export'u kaldığı için artık var olmayan
        # content.generated sabitlerini import etmeye devam edebiliyordu.
        index = self.ui / 'index.ts'
        old_lines = index.read_text(encoding='utf-8').splitlines() if index.exists() else []
        stems = [x[1] for x in sections]
        if self.feature == 'landing':
            stems = ['header', *stems, 'footer']

        export_re = re.compile(r"^\s*export\s+\*\s+from\s+['\"]\./([^'\"]+)['\"]\s*;?\s*$")
        old_generated = {m.group(1) for line in old_lines if (m := export_re.match(line))}
        current_generated = set(stems)

        # Yalnızca index.ts tarafından daha önce yönetilen ve artık üretilmeyen
        # bileşenleri temizle. Her eski section'ın bölünmüş alt bileşenleri de
        # <section>-*.tsx biçiminde tutulur.
        for stale in sorted(old_generated - current_generated):
            candidates = [self.ui / f'{stale}.tsx', *self.ui.glob(f'{stale}-*.tsx')]
            for candidate in candidates:
                if candidate.is_file():
                    candidate.unlink()

        # Kullanıcının elle eklediği, export * formatında olmayan satırları koru.
        manual_lines = [line for line in old_lines if not export_re.match(line)]
        generated_lines = [f"export * from './{stem}'" for stem in stems]
        index_text = '\n'.join([*manual_lines, *generated_lines]).rstrip() + '\n'
        self.write(index, index_text)

        # Oluşturulan her bileşenin import ettiği veri sabitinin aynı çalıştırmada
        # content.generated.ts içinde gerçekten export edildiğini doğrula.
        exported = set(re.findall(r"^export\s+const\s+([A-Za-z_$][\w$]*)\s*:", body, re.M))
        missing_imports = set()
        for component in self.ui.glob('*.tsx'):
            if component.name in ('rich.tsx',):
                continue
            source = component.read_text(encoding='utf-8')
            for match in re.finditer(
                    r"import\s*\{([^}]+)\}\s*from\s*['\"]\./content\.generated['\"]",
                    source):
                names = {part.strip().split(' as ')[0].strip()
                         for part in match.group(1).split(',') if part.strip()}
                missing_imports.update(names - exported)
        if missing_imports:
            raise RuntimeError(
                'content.generated.ts içinde export edilmeyen veri sabitleri import ediliyor: '
                + ', '.join(sorted(missing_imports))
                + '. Eski/uyumsuz bileşen dosyalarını kontrol edin.')

        tags = []
        for key, stem, name in sections:
            src = (self.ui / f'{stem}.tsx').read_text(encoding='utf-8')
            prop = ' goTo={goTo}' if f'function {name}({{ goTo }}' in src else ''
            tags.append(f'        <{self.ns}.{name}{prop} />')
        self.write(self.app / 'use-section-scroll.ts', HOOK)
        imports = ', '.join(sorted({'Core', 'Landing', self.ns}))  # Header/Footer hep Landing'den
        page = (PAGE.replace('__SECTIONS__', '\n'.join(tags))
                .replace('__MAIN__', self.main_cls or 'w-full').replace('__IMPORTS__', imports).replace('__NAME__', self.ns))
        self.write(self.app / f'{self.feature}-page.tsx', page)
        self.register()

    def register(self):
        """Namespace export'u ve Next rotasını ekler."""
        index = self.out / 'clients/packages/ui/src/index.tsx'
        line = f"export * as {self.ns} from './components/{self.feature}'"
        if index.is_file():
            old = index.read_text(encoding='utf-8')
            if f"'./components/{self.feature}'" not in old:
                self.write(index, old.rstrip('\n') + '\n' + line + '\n')
        else:
            self.warnings.append(f'ui/src/index.tsx içine elle ekleyin: {line}')
        apps = self.out / 'clients/apps/next/app'
        route = apps / self.feature / 'page.tsx'
        if route.exists():
            return  # var olan rotaya dokunulmaz
        sample = apps / 'landing/page.tsx'
        text = sample.read_text(encoding='utf-8') if sample.is_file() else ''
        found = re.search(r"from '([^']*features/)landing", text)
        base = found.group(1) if found else 'app/features/'
        self.write(route, ROUTE.replace('__NAME__', self.ns)
                   .replace('__PATH__', f'{base}{self.feature}/{self.feature}-page'))


RICH = """'use client'

import { Linking } from 'react-native'
import * as Core from '../core'

export type RichValue = string | { t: string; bold?: boolean; href?: string }[]

export function Rich({ value }: { value: RichValue }) {
  if (typeof value === 'string') return value

  return value.map(({ t, bold, href }) => (
    <Core.T
      key={t}
      className={href ? 'text-primary font-semibold underline' : bold ? 'font-bold' : ''}
      onPress={href ? () => Linking.openURL(href) : undefined}
    >
      {t}
    </Core.T>
  ))
}
"""

HOOK = """'use client'

export function useSectionScroll() {
  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return { goTo }
}
"""

PAGE = """'use client'

import { __IMPORTS__ } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function __NAME__Page() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="__MAIN__">
__SECTIONS__
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
"""

def ask_ollama(model, prompt, schema):
    host = os.environ.get('OLLAMA_HOST', '127.0.0.1:11434')
    url = (host if host.startswith('http') else 'http://' + host) + '/api/chat'
    body = json.dumps({'model': model, 'stream': False, 'think': False, 'format': schema,
                       'keep_alive': 0,  # cevap gelince model RAM'den atılır
                       'options': {'temperature': 0, 'num_ctx': 8192},
                       'messages': [{'role': 'user', 'content': prompt}]}).encode()
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    request = urllib.request.Request(url, body, {'content-type': 'application/json'})
    with opener.open(request, timeout=900) as response:
        return json.loads(json.load(response)['message']['content'])


def behaviours(html_path, model, use_ai):
    """Ayar dosyasını okur; yalnızca çözülemeyen davranış varsa AI'a sorar."""
    config_path = html_path.with_suffix('.stitch.json')
    config = json.loads(config_path.read_text(encoding='utf-8')) if config_path.is_file() else {}
    source = html_path.read_text(encoding='utf-8')
    scripts = '\n'.join(x for x in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',
                                               source, re.S) if 'tailwind.config' not in x)
    digest = hashlib.sha1(scripts.encode()).hexdigest()[:12]
    tree = Tree()
    tree.feed(source)
    ids = {n.attrs['id']: n for n in tree.root.walk() if n.attrs.get('id')}
    open_buttons = [k for k, n in ids.items()
                    if n.tag == 'button' and k in scripts
                    and not {'aria-expanded', 'data-download-app'} & set(n.attrs)]
    if config.get('script') != digest and open_buttons:
        if not use_ai:
            print('AI kapalı; şu butonların davranışı yazılmadı:', ', '.join(open_buttons))
            return config
        listing = '\n'.join(
            f'{k} <{n.tag}> {" ".join("".join(x.text for x in n.walk()).split())[:60]}'
            for k, n in ids.items() if k in scripts)

        def array(*keys):
            return {'type': 'array', 'items': {
                'type': 'object', 'required': list(keys),
                'properties': {k: {'type': 'string'} for k in keys}}}

        schema = {'type': 'object', 'required': ['buttons', 'visible', 'texts'], 'properties': {
            'buttons': array('id', 'scroll_to'), 'visible': array('element_id', 'button_id'),
            'texts': array('element_id', 'text')}}
        prompt = (
            'Read the JavaScript and describe what clicking each button does.\n'
            'buttons: every button with a click handler; scroll_to = id it scrolls to, or "".\n'
            'visible: elements that start hidden and become visible after a button click '
            '(one entry per element and button).\n'
            'texts: elements whose textContent the script replaces; copy the string exactly.\n'
            f'Buttons to explain: {", ".join(open_buttons)}\n\nElements:\n{listing}\n\n'
            f'JavaScript:\n{scripts[:12000]}')
        print(f'Yerel AI soruluyor ({model}); CPU\'da birkaç dakika sürebilir...')
        try:
            answer = ask_ollama(model, prompt, schema)
        except (OSError, ValueError, KeyError) as error:
            print(f'UYARI: Ollama cevap vermedi ({error}). Davranışlar atlandı.\n'
                  f'  Ollama çalışıyor mu, "ollama pull {model}" yapıldı mı?')
            return config
        # modelin uydurduğu id ve metinler elenir
        buttons = {b['id']: ['%s' % b['id'], b['scroll_to'] if b['scroll_to'] in ids else '']
                   for b in answer.get('buttons', []) if b.get('id') in open_buttons}
        show = {}
        for v in answer.get('visible', []):
            if v.get('element_id') in ids and v.get('button_id') in buttons:
                show.setdefault(v['element_id'], []).append(v['button_id'])
        config.update({
            'script': digest, 'choices': buttons,
            # iki butonda da görünen eleman tek koşulla ifade edilemez: sonuncusu alınır
            'show_when': {k: v[-1] for k, v in show.items()},
            'texts': {t['element_id']: t['text'] for t in answer.get('texts', [])
                      if t.get('element_id') in ids and t.get('text') and t['text'] in scripts}})
        config_path.write_text(json.dumps(config, ensure_ascii=False, indent=2), encoding='utf-8')
        print(f'Davranışlar kaydedildi: {config_path} (yanlışsa elle düzeltip tekrar çalıştırın)')
    return config


ROUTE = """'use client'

import { __NAME__Page } from '__PATH__'

export default function Page() {
  return <__NAME__Page />
}
"""

def convert(html, args, feature):
    for table in (NAMES, CHOICES, SHOW_WHEN, TEXTS, SPLIT):
        table.clear()  # bir sayfanın ayarı diğerine taşınmasın
    SPACING.clear()
    SPACING.update(read_spacing(html.read_text(encoding='utf-8')))
    config = behaviours(html, args.model, not args.no_ai)
    NAMES.update(config.get('names', {}))
    CHOICES.update({k: tuple(v) for k, v in config.get('choices', {}).items()})
    SHOW_WHEN.update(config.get('show_when', {}))
    TEXTS.update(config.get('texts', {}))
    SPLIT.update(config.get('split', []))
    g = Generator(html, args.repo or args.out, feature)
    g.run()
    if args.repo:  # projedeki biome.json ile biçimlendir
        import subprocess
        files = [str(x.resolve()) for x in g.written if x.suffix in ('.ts', '.tsx')]
        if shutil.which('yarn'):
            subprocess.run(['yarn', 'biome', 'check', '--write', *files], cwd=args.repo / 'clients')
        else:
            print('yarn bulunamadı; biome biçimlendirmesi atlandı.')
    for path in g.written:
        lines = len(path.read_text(encoding='utf-8').splitlines())
        print(f'{lines:4} satır  {path}' + ('  (!150+)' if lines > 150 else ''))
    print(f'{len(set(g.images.values()))} görsel -> {g.public}')
    for w in g.warnings:
        print('UYARI:', w)
    if g.missing:
        raise RuntimeError('EKSİK ÇEVİRİ:\n  ' + '\n  '.join(g.missing))
    print('Kontrol tamam: tüm bölümler ve metinler kodda.')


def assign_names(pages, root, override):
    """Her HTML'e benzersiz ve kalıcı bir klasör adı verir (stitch-map.json)."""
    map_path = root / 'stitch-map.json'
    saved = json.loads(map_path.read_text(encoding='utf-8')) if map_path.is_file() else {}
    names = {}
    for html in pages:
        key = html.relative_to(root).as_posix()
        if override:
            name = feature_name(html, override)
        else:
            # <title> her çalıştırmada tek kaynak: eski stitch-map.json adları
            # HTML title değiştiğinde Türkçe/eski route adını geri getirmesin.
            base = name = feature_name(html)
            n = 2
            used = {v for k, v in saved.items() if k != key}
            while name in used:
                name, n = f'{base}-{n}', n + 1
        saved[key] = names[html] = name
    map_path.write_text(json.dumps(saved, ensure_ascii=False, indent=2), encoding='utf-8')
    return names


def find_pages(folder):
    """.html/.htm (büyük-küçük harf fark etmez), kısayol klasörleri ve .zip'ler."""
    pages, seen = [], set()
    for top, dirs, files in os.walk(folder, followlinks=True):
        real = os.path.realpath(top)
        if real in seen:  # kısayol döngüsü
            dirs.clear()
            continue
        seen.add(real)
        dirs[:] = sorted(d for d in dirs if d not in ('node_modules', '.unzipped', '__MACOSX'))
        for name in sorted(files):
            path = Path(top) / name
            if name.startswith('._'):
                continue
            if path.suffix.lower() in ('.html', '.htm'):
                pages.append(path)
            elif path.suffix.lower() == '.zip':
                pages += unzip(path)
    return pages


def unzip(path):
    """Zip'i yanındaki .unzipped/<ad>/ klasörüne bir kez açar; zip silinmez."""
    target = path.parent / '.unzipped' / path.stem
    try:
        if not target.exists():
            with zipfile.ZipFile(path) as archive:
                archive.extractall(target)  # zipfile '..' ve mutlak yolları temizler
    except (zipfile.BadZipFile, OSError, RuntimeError) as error:
        print(f'UYARI: {path.name} açılamadı: {error}')
        return []
    return find_pages(target)


def main():
    p = argparse.ArgumentParser(description=__doc__,
                                formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('sources', type=Path, nargs='*',
                   help='design/* gibi birden çok klasör/dosya; varsayılan: design/*')
    p.add_argument('--repo', type=Path, help='repo kökü (clients/ içeren dizin)')
    p.add_argument('--out', type=Path, help='repoya yazmak yerine bu klasöre üret')
    p.add_argument('--feature', help='yalnızca tek dosyada: klasör/rota adı')
    p.add_argument('--model', default='qwen3.5:4b', help='Ollama modeli')
    p.add_argument('--no-ai', action='store_true', help='Ollama hiç çağrılmasın')
    args = p.parse_args()
    if not args.repo and not args.out:  # proje klasöründen çalıştırıldıysa repoyu kendin bul
        here = Path.cwd()
        args.repo = next((d for d in [here, *here.parents] if (d / 'clients').is_dir()), None)
    args.out = args.out or Path('stitch-out')
    if args.repo and not (args.repo / 'clients').is_dir():
        sys.exit(f'{args.repo} altında clients/ yok.')
    sources = args.sources or sorted(((args.repo or Path('.')) / 'design').glob('*'))
    if not sources:
        sys.exit('design/ altında bir şey yok.')
    pages, roots = [], []
    for source in sources:
        if not source.exists():
            sys.exit(f'{source} bulunamadı.')
        source = source.absolute()  # kısayollar design/ altında kalsın
        # ad listesi hep aynı yerde dursun: en yakın design/ klasörü
        design = next((d for d in [source, *source.parents] if d.name == 'design'), None)
        roots.append(design or (source if source.is_dir() else source.parent))
        if source.is_dir():
            pages += find_pages(source)
        elif source.suffix.lower() == '.zip':
            pages += unzip(source)
        elif source.suffix.lower() in ('.html', '.htm'):
            pages.append(source)  # design/* içindeki .md, .png vb. atlanır
    pages = list(dict.fromkeys(pages))
    root = Path(os.path.commonpath(roots))
    if args.feature and len(pages) != 1:
        sys.exit('--feature yalnızca tek HTML dosyasıyla kullanılır.')
    if not pages:
        seen = [str(x) for s in sources for x in ([s] if s.is_file() else list(s.rglob('*'))[:15])]
        sys.exit('HTML bulunamadı. Taranan yerde bunlar var:\n  ' + '\n  '.join(seen[:25]))
    print(f'Hedef: {(args.repo or args.out).resolve()}')
    print(f'stitch2tamagui v15 | {len(pages)} sayfa')
    failed = []
    for html, feature in assign_names(pages, root, args.feature).items():
        print(f'\n=== {html.relative_to(root)} -> {feature} ===')
        try:
            convert(html, args, feature)
        except (Exception, SystemExit) as error:  # biri bozuksa diğerleri sürsün
            failed.append(f'{html.relative_to(root)}: {error}')
            print('HATA:', error)
    if failed:
        sys.exit('\nÇevrilemeyen sayfalar:\n' + '\n'.join(failed))


if __name__ == '__main__':
    main()