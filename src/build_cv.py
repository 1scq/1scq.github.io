"""Build the one-page CV. Requires reportlab and Pillow; run from any directory."""

from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.platypus import Paragraph
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from PIL import Image, ImageOps
import json
import os
import argparse
import re

parser = argparse.ArgumentParser(description="Build the English or Chinese one-page CV.")
parser.add_argument("--lang", choices=("en", "zh"), default="en")
IS_ZH = parser.parse_args().lang == "zh"

ROOT = Path(__file__).resolve().parents[1]
FONT_DIR = Path(os.environ.get("CV_FONT_DIR", "/System/Library/Fonts/Supplemental"))
FONT_FILES = {
    "CV": "Times New Roman.ttf",
    "CV-Bold": "Times New Roman Bold.ttf",
    "CV-Italic": "Times New Roman Italic.ttf",
    "CV-BoldItalic": "Times New Roman Bold Italic.ttf",
}
if IS_ZH:
    cjk_font = os.environ.get("CV_CJK_FONT", str(FONT_DIR / "Songti.ttc"))
    for face, index in {"CV": 6, "CV-Bold": 1, "CV-Italic": 6, "CV-BoldItalic": 1}.items():
        pdfmetrics.registerFont(TTFont(face, cjk_font, subfontIndex=index))
    for face, filename in FONT_FILES.items():
        pdfmetrics.registerFont(TTFont(face.replace("CV", "CVLatin"), str(FONT_DIR / filename)))
    pdfmetrics.registerFontFamily("CVLatin", normal="CVLatin", bold="CVLatin-Bold",
                                  italic="CVLatin-Italic", boldItalic="CVLatin-BoldItalic")
else:
    for face, filename in FONT_FILES.items():
        pdfmetrics.registerFont(TTFont(face, str(FONT_DIR / filename)))
pdfmetrics.registerFontFamily("CV", normal="CV", bold="CV-Bold", italic="CV-Italic", boldItalic="CV-BoldItalic")

suffix = "-zh" if IS_ZH else ""
DATA = json.loads((ROOT / f"docs/cv/chengqi-shi-cv{suffix}.json").read_text())
OUT = ROOT / f"output/pdf/chengqi-shi-cv{suffix}.pdf"
OUT.parent.mkdir(parents=True, exist_ok=True)
W, H = A4
LEFT, RIGHT, BODY = 40, W - 40, 137
INK, BLUE, MUTED = "#17212b", "#365f73", "#617080"
c = canvas.Canvas(str(OUT), pagesize=A4)
c.setTitle("石澄錡 | 个人简历" if IS_ZH else "Chengqi Shi | Curriculum Vitae")
c.setAuthor("Chengqi Shi")


def paragraph(text, x, top, width, size=10.1, leading=12.1, color=INK, font="CV"):
    if IS_ZH:
        if re.search(r"[\u3400-\u9fff]", text):
            leading = max(leading, size * 1.3)
        else:
            font = "CVLatin"
    style = ParagraphStyle("cv", fontName=font, fontSize=size, leading=leading,
                           textColor=HexColor(color), alignment=TA_LEFT,
                           wordWrap="CJK" if IS_ZH and font == "CV" else None,
                           allowWidows=0, allowOrphans=0)
    p = Paragraph(text, style)
    _, height = p.wrap(width, H)
    p.drawOn(c, x, top - height)
    return top - height


def link(label, url):
    return f'<a href="{url}" color="{BLUE}">{label}</a>'


def section(title, entries, top, note=None):
    c.setFillColor(HexColor(BLUE))
    c.rect(LEFT, top - 13, 2.1, 13, fill=1, stroke=0)
    label_bottom = paragraph(title.upper(), LEFT + 8, top - 1, BODY - LEFT - 20,
              size=9.2, leading=11.1, color=BLUE)
    if note:
        paragraph(note, LEFT + 8, label_bottom - 4, BODY - LEFT - 12,
                  size=8.5, leading=10, color=MUTED)
    y = top
    for entry in entries:
        date = entry.get("date")
        if date:
            date_font = "CVLatin" if IS_ZH and not re.search(r"[\u3400-\u9fff]", date) else "CV"
            date_width = pdfmetrics.stringWidth(date, date_font, 9.2)
            paragraph(date, RIGHT - date_width, y - 1, date_width + 1,
                      size=9.2, leading=11, color=MUTED)
        else:
            date_width = 0
        title_width = RIGHT - BODY - date_width - (12 if date else 0)
        y = paragraph(entry["title"], BODY, y, title_width,
                      size=10.4, leading=12.2)
        for line in entry.get("lines", []):
            y = paragraph(line, BODY, y - 2, RIGHT - BODY,
                          size=9.7, leading=11.6)
        y -= 2 if IS_ZH else entry.get("gap", 4)
    return y + 2


# Circular portrait and compact contact header, following the supplied reference.
photo_x, photo_y, diameter = LEFT, H - 119, 88
with Image.open(ROOT / "assets/badge-portrait.png") as portrait:
    photo = ImageOps.fit(portrait.convert("RGB"), (640, 640),
                         method=Image.Resampling.LANCZOS, centering=(0.5, 0.15))
c.saveState()
p = c.beginPath()
p.circle(photo_x + diameter / 2, photo_y + diameter / 2, diameter / 2)
c.clipPath(p, stroke=0, fill=0)
c.drawImage(ImageReader(photo), photo_x, photo_y,
            width=diameter, height=diameter, mask="auto")
c.restoreState()
c.setStrokeColor(HexColor(BLUE))
c.setLineWidth(0.6)
c.circle(photo_x + diameter / 2, photo_y + diameter / 2, diameter / 2, stroke=1, fill=0)
y = H - 35
y = paragraph("石澄錡 | Chengqi Shi" if IS_ZH else "Chengqi Shi", BODY, y, RIGHT - BODY,
              size=24 if IS_ZH else 28, leading=30)
y = paragraph("本科生" if IS_ZH else "Undergraduate Student", BODY, y - 2, RIGHT - BODY,
              size=11.5, leading=14, color=BLUE)
y = paragraph("具身智能与人形机器人" if IS_ZH else "Embodied Intelligence &amp; Humanoid Robotics", BODY, y - 3,
              RIGHT - BODY, size=10.1, leading=12, color=MUTED)
y = paragraph("西安交通大学 | 中国 · 西安 / 上海" if IS_ZH else "Xi'an Jiaotong University | Xi'an / Shanghai, China", BODY, y - 3,
              RIGHT - BODY, size=9.8, leading=12, color=BLUE)
y = paragraph(link("cqshi@stu.xjtu.edu.cn", "mailto:cqshi@stu.xjtu.edu.cn")
              + " | " + link("个人主页" if IS_ZH else "Homepage", "https://1scq.github.io/")
              + " | " + link("GitHub", "https://github.com/lnscq")
              + " | " + link("Google Scholar", "https://scholar.google.com/citations?user=kj8WqooAAAAJ"),
              BODY, y - 3, RIGHT - BODY, size=9.5, leading=12)
y = min(y - 13, H - 136)
c.setStrokeColor(HexColor("#d6dfe5"))
c.setLineWidth(0.6)
c.line(LEFT, y, RIGHT, y)
y -= 16
for item in DATA["sections"]:
    y = section(item["title"], item["entries"], y, item.get("note")) - 4
if y < 26:
    raise ValueError(f"CV content overflows the page: bottom={y:.1f}")
c.save()
print(f"Created {OUT}; content bottom: {y:.1f} pt")
