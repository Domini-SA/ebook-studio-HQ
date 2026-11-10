# Gera public/samples/lighting-diagram-book-sample.pdf: amostra-modelo de 6 páginas da The Lighting Diagram Book.
# FICTÍCIO: trocar pelo PDF real do ebook antes de publicar (09, Conteúdo). Precisa de fpdf2 (pip install fpdf2).
# Rodar da raiz: python scripts/make-sample.py
import math
import os

from fpdf import FPDF

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "samples", "lighting-diagram-book-sample.pdf")

COBALT = (0, 89, 179)
DEEP = (4, 38, 79)
INK = (10, 26, 47)
SOFT = (74, 91, 112)
TUNGSTEN = (255, 227, 168)
TINT = (232, 240, 250)


class Sample(FPDF):
    def footer(self):
        if self.page_no() == 1:
            return
        self.set_y(-12)
        self.set_font("Courier", size=7)
        self.set_text_color(*SOFT)
        self.cell(0, 5, "Sample - The Lighting Diagram Book v1.2 - Ebook Studio - ebookstudiohq.com", align="C")


def circle(pdf, x, y, r, style="D"):
    pdf.ellipse(x - r, y - r, 2 * r, 2 * r, style=style)


def softbox(pdf, cx, cy, w, h, angle):
    a = math.radians(angle)
    pts = []
    for dx, dy in ((-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)):
        pts.append((cx + dx * math.cos(a) - dy * math.sin(a), cy + dx * math.sin(a) + dy * math.cos(a)))
    pdf.polygon(pts, style="D")
    pdf.line(*pts[0], *pts[2])
    pdf.line(*pts[1], *pts[3])


def camera(pdf, x, y, s=7):
    pdf.polygon([(x - s, y + s), (x + s, y + s), (x, y - s)], style="D")


def dashed(pdf, x1, y1, x2, y2):
    pdf.set_dash_pattern(dash=1.5, gap=1.5)
    pdf.line(x1, y1, x2, y2)
    pdf.set_dash_pattern()


def head(pdf, text):
    pdf.set_font("Courier", size=8)
    pdf.set_text_color(*COBALT)
    pdf.set_xy(16, 16)
    pdf.cell(0, 5, text.upper())
    pdf.set_draw_color(*COBALT)
    pdf.set_line_width(0.6)
    pdf.line(16, 23, 132, 23)


def para(pdf, text, size=9.5, color=INK, gap=3):
    pdf.set_font("Helvetica", size=size)
    pdf.set_text_color(*color)
    pdf.multi_cell(116, size * 0.5, text)
    pdf.ln(gap)


def plan_page(pdf, title, key, fill, cam, page):
    pdf.add_page()
    head(pdf, f"Setup - {title}")
    pdf.set_draw_color(*COBALT)
    pdf.set_line_width(0.6)
    circle(pdf, 74, 100, 12)
    softbox(pdf, 40, 62, 30, 18, 32)
    dashed(pdf, 50, 72, 64, 90)
    pdf.set_line_width(0.8)
    pdf.arc(96, 84, 12, 32, -70, 70)
    pdf.set_line_width(0.6)
    dashed(pdf, 86, 100, 98, 100)
    dashed(pdf, 74, 112, 74, 150)
    camera(pdf, 74, 158)
    pdf.set_font("Courier", size=7.5)
    pdf.set_text_color(*COBALT)
    pdf.text(18, 92, key)
    pdf.text(92, 124, fill)
    pdf.text(84, 160, cam)
    pdf.set_font("Courier", size=8)
    pdf.set_text_color(*SOFT)
    pdf.text(16, 196, page)


def build():
    pdf = Sample(format="A5")
    pdf.set_auto_page_break(False)
    pdf.set_title("The Lighting Diagram Book - 6-page sample")
    pdf.set_author("Ebook Studio")

    # 1. Capa
    pdf.add_page()
    pdf.set_fill_color(*DEEP)
    pdf.rect(0, 0, 148, 210, style="F")
    pdf.set_text_color(255, 255, 255)
    pdf.set_font("Helvetica", style="B", size=40)
    pdf.set_xy(16, 30)
    pdf.multi_cell(116, 16, "THE\nLIGHTING\nDIAGRAM\nBOOK")
    pdf.set_draw_color(255, 255, 255)
    pdf.set_line_width(0.7)
    softbox(pdf, 26, 140, 14, 9, 0)
    circle(pdf, 46, 140, 5)
    pdf.polygon([(58, 135), (68, 140), (58, 145)], style="D")
    pdf.set_font("Courier", size=9)
    pdf.set_text_color(*TUNGSTEN)
    pdf.text(16, 160, "24 SETUPS - SAMPLE: 6 PAGES")
    pdf.set_text_color(255, 255, 255)
    pdf.text(16, 192, "EBOOK STUDIO")

    # 2. Como ler a planta
    pdf.add_page()
    head(pdf, "How to read the plan")
    pdf.set_xy(16, 30)
    para(pdf, "Every setup is drawn from above, to scale. The subject is the circle in the middle; everything else is "
              "placed by distance and angle from it. Dashed lines are measurements, dotted lines are light.")
    legend = [("Subject", "circle"), ("Softbox", "softbox"), ("Camera", "camera"), ("Reflector", "arc")]
    y = 74
    pdf.set_draw_color(*COBALT)
    pdf.set_line_width(0.6)
    for name, kind in legend:
        if kind == "circle":
            circle(pdf, 24, y, 4)
        elif kind == "softbox":
            softbox(pdf, 24, y, 10, 6, 0)
        elif kind == "camera":
            camera(pdf, 24, y, 4)
        else:
            pdf.arc(18, y - 6, 8, 12, -70, 70)
        pdf.set_font("Helvetica", size=10)
        pdf.set_text_color(*INK)
        pdf.text(36, y + 1.5, name)
        y += 16

    # 3. Sumário
    pdf.add_page()
    head(pdf, "Contents")
    rows = [("Faces", "8 setups", "12"), ("Products", "6 setups", "62"), ("Daylight", "5 setups", "102"),
            ("Interviews", "5 setups", "136"), ("Settings table", "all 24", "170")]
    y = 36
    for part, n, page in rows:
        pdf.set_font("Helvetica", style="B", size=12)
        pdf.set_text_color(*INK)
        pdf.text(16, y, part)
        pdf.set_font("Courier", size=9)
        pdf.set_text_color(*SOFT)
        pdf.text(80, y, n)
        pdf.text(122, y, page)
        pdf.set_draw_color(*TINT)
        pdf.line(16, y + 4, 132, y + 4)
        y += 14

    # 4 e 5. O spread das páginas 30-31
    plan_page(pdf, "Rembrandt with a fill card", "KEY 1.2 M - 45 DEG", "FILL CARD 0.8 M", "CAMERA 85 MM - 2.4 M", "30")
    pdf.add_page()
    pdf.set_xy(16, 18)
    pdf.set_font("Helvetica", style="B", size=17)
    pdf.set_text_color(*INK)
    pdf.cell(0, 8, "REMBRANDT WITH A FILL CARD")
    pdf.set_xy(16, 32)
    para(pdf, "Why the key sits at 45 degrees: it lights the near cheek fully and leaves a small triangle of light under "
              "the far eye. Move it further round and the triangle closes; bring it toward the camera and the face goes flat.")
    para(pdf, "Why a card and not a second light: the card returns about one stop less than the key, so the shadow side "
              "keeps its shape and still shows detail.", size=9, color=SOFT)
    settings = [("KEY", "SOFTBOX 60 x 90 CM - 1.2 M - 45 DEG - 1/2 POWER"), ("FILL", "WHITE CARD - 0.8 M - -1 STOP"),
                ("CAMERA", "85 MM - 2.4 M - F/4 - 1/160 - ISO 100"), ("VIDEO", "SAME PLAN; KEY AT 3200 K, 24 FPS - 1/50")]
    y = pdf.get_y() + 2
    pdf.set_draw_color(*COBALT)
    pdf.set_line_width(0.6)
    pdf.rect(16, y, 116, 8 * len(settings))
    for i, (k, v) in enumerate(settings):
        pdf.set_font("Courier", size=7)
        pdf.set_text_color(*COBALT)
        pdf.text(19, y + 5.2 + i * 8, k)
        pdf.set_text_color(*INK)
        pdf.text(38, y + 5.2 + i * 8, v)
    pdf.set_font("Courier", size=8)
    pdf.set_text_color(*SOFT)
    pdf.text(126, 196, "31")

    # 6. Segundo setup
    plan_page(pdf, "Clamshell, one softbox", "KEY 1 M - ABOVE", "WHITE CARD BELOW", "CAMERA 85 MM - 2 M", "22")

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    pdf.output(OUT)
    print(OUT, pdf.page_no(), "pages")


if __name__ == "__main__":
    build()
