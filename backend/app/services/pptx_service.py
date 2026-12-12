import math
import re
from io import BytesIO
from pptx import Presentation as PptxPresentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Inches, Pt

SLIDE_WIDTH_IN = 13.333
SLIDE_HEIGHT_IN = 7.5

HEX_COLOR_RE = re.compile(r"^#?([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$")

SLIDE_THEMES = {
    "midnight-luxe": {
        "id": "midnight-luxe",
        "composition": "luxe",
        "mode": "dark",
        "fontHeading": "Georgia",
        "fontBody": "Segoe UI",
        "fontMono": "Consolas",
        "background": "#070B14",
        "surface": "#0F172A",
        "surfaceAlt": "#0C2244",
        "border": "#1E4B6E",
        "surfaceAltBorder": "#2563EB",
        "divider": "#243247",
        "heading": "#F8FAFC",
        "subtitle": "#94A3B8",
        "body": "#E2E8F0",
        "muted": "#64748B",
        "accent": "#38BDF8",
        "accentSecondary": "#3B82F6",
    },
    "aurora-gradient": {
        "id": "aurora-gradient",
        "composition": "aurora",
        "mode": "dark",
        "fontHeading": "Segoe UI",
        "fontBody": "Segoe UI",
        "fontMono": "Consolas",
        "background": "#0B1021",
        "surface": "#161E36",
        "surfaceAlt": "#112E32",
        "border": "#2E3A58",
        "surfaceAltBorder": "#34D399",
        "divider": "#29334D",
        "heading": "#FFFFFF",
        "subtitle": "#CBD5E1",
        "body": "#F1F5F9",
        "muted": "#94A3B8",
        "accent": "#34D399",
        "accentSecondary": "#A78BFA",
    },
    "swiss-editorial": {
        "id": "swiss-editorial",
        "composition": "swiss",
        "mode": "light",
        "fontHeading": "Arial",
        "fontBody": "Segoe UI",
        "fontMono": "Consolas",
        "background": "#F8F7F4",
        "surface": "#FFFFFF",
        "surfaceAlt": "#EFECE6",
        "border": "#18181B",
        "surfaceAltBorder": "#E11D48",
        "divider": "#D4D2CC",
        "heading": "#111111",
        "subtitle": "#52525B",
        "body": "#1F1F23",
        "muted": "#71717A",
        "accent": "#E11D48",
        "accentSecondary": "#111111",
    },
    "neo-brutalist": {
        "id": "neo-brutalist",
        "composition": "brutalist",
        "mode": "light",
        "fontHeading": "Arial",
        "fontBody": "Segoe UI",
        "fontMono": "Consolas",
        "background": "#FFFDF5",
        "surface": "#FFFFFF",
        "surfaceAlt": "#FEF08A",
        "border": "#111111",
        "surfaceAltBorder": "#111111",
        "divider": "#111111",
        "heading": "#111111",
        "subtitle": "#27272A",
        "body": "#18181B",
        "muted": "#52525B",
        "accent": "#2563EB",
        "accentSecondary": "#FACC15",
        "accentTertiary": "#FF5A36",
    },
    "glassmorphism": {
        "id": "glassmorphism",
        "composition": "glass",
        "mode": "light",
        "fontHeading": "Segoe UI",
        "fontBody": "Segoe UI",
        "fontMono": "Consolas",
        "background": "#E6ECFA",
        "surface": "#F7F9FF",
        "surfaceAlt": "#EDF1FE",
        "border": "#FFFFFF",
        "surfaceAltBorder": "#818CF8",
        "divider": "#CBD5F5",
        "heading": "#0F172A",
        "subtitle": "#334155",
        "body": "#1E293B",
        "muted": "#475569",
        "accent": "#4F46E5",
        "accentSecondary": "#0284C7",
    },
    "corporate-elite": {
        "id": "corporate-elite",
        "composition": "corporate",
        "mode": "light",
        "fontHeading": "Georgia",
        "fontBody": "Segoe UI",
        "fontMono": "Consolas",
        "background": "#FCFBF8",
        "surface": "#FFFFFF",
        "surfaceAlt": "#F4F6FA",
        "border": "#DCE2EC",
        "surfaceAltBorder": "#C99A2E",
        "divider": "#E2E6EE",
        "navy": "#0F2342",
        "heading": "#0F2342",
        "subtitle": "#475569",
        "body": "#1E293B",
        "muted": "#64748B",
        "accent": "#B8860B",
        "accentSecondary": "#0F2342",
    },
    "creative-studio": {
        "id": "creative-studio",
        "composition": "creative",
        "mode": "light",
        "fontHeading": "Arial",
        "fontBody": "Segoe UI",
        "fontMono": "Consolas",
        "background": "#FFF8F2",
        "surface": "#FFFFFF",
        "surfaceAlt": "#ECFDF5",
        "border": "#F3E3D5",
        "surfaceAltBorder": "#99F6E4",
        "divider": "#F1DFCE",
        "heading": "#18181B",
        "subtitle": "#52525B",
        "body": "#27272A",
        "muted": "#71717A",
        "accent": "#EA580C",
        "accentSecondary": "#0D9488",
        "accentTertiary": "#4F46E5",
    },
    "soft-pastel": {
        "id": "soft-pastel",
        "composition": "pastel",
        "mode": "light",
        "fontHeading": "Georgia",
        "fontBody": "Segoe UI",
        "fontMono": "Consolas",
        "background": "#FDF8F6",
        "surface": "#FFFFFF",
        "surfaceAlt": "#F2F8F4",
        "border": "#F0E0DE",
        "surfaceAltBorder": "#CDE2D5",
        "divider": "#F2E5E3",
        "heading": "#2D2226",
        "subtitle": "#6D5A61",
        "body": "#3B2E33",
        "muted": "#8A767D",
        "accent": "#B56576",
        "accentSecondary": "#6D9B83",
        "pastelSwatches": ["#FDF2F4", "#F2F8F4", "#F4F1FC", "#FEF8EC"],
    },
}

LEGACY_THEME_MAP = {
    "modern": "swiss-editorial",
    "nordic": "corporate-elite",
    "sage": "soft-pastel",
    "obsidian": "midnight-luxe",
    "midnight": "midnight-luxe",
    "plum": "aurora-gradient",
}

CREATIVE_PALETTE = ["#EA580C", "#0D9488", "#4F46E5", "#D97706"]
BRUTALIST_CARD_BG = ["#FFFFFF", "#FEF08A", "#DBEAFE", "#FFE4E6"]
PASTEL_CARD_BG = ["#FDF2F4", "#F2F8F4", "#F4F1FC", "#FEF8EC"]

ALIGN_MAP = {
    "left": PP_ALIGN.LEFT,
    "center": PP_ALIGN.CENTER,
    "right": PP_ALIGN.RIGHT,
}


def get_theme(theme_id):
    if not theme_id or not isinstance(theme_id, str):
        return SLIDE_THEMES["swiss-editorial"]
    normalized = theme_id.strip().lower()
    mapped = LEGACY_THEME_MAP.get(normalized, normalized)
    return SLIDE_THEMES.get(mapped, SLIDE_THEMES["swiss-editorial"])


def hex_to_rgb(value, fallback="#1C1917"):
    candidate = value if isinstance(value, str) else fallback
    match = HEX_COLOR_RE.match(candidate.strip())
    if not match:
        match = HEX_COLOR_RE.match(fallback.lstrip("#"))
    hex_digits = match.group(1)
    if len(hex_digits) == 3:
        hex_digits = "".join(ch * 2 for ch in hex_digits)
    return RGBColor(
        int(hex_digits[0:2], 16),
        int(hex_digits[2:4], 16),
        int(hex_digits[4:6], 16),
    )


def set_slide_background(slide, hex_color):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = hex_to_rgb(hex_color)


def add_rect(
    slide,
    x,
    y,
    width,
    height,
    fill_color=None,
    border_color=None,
    border_pt=1.0,
    rounded=False,
    radius=0.08,
    shape_type=None,
):
    resolved_shape = shape_type or (
        MSO_SHAPE.ROUNDED_RECTANGLE if rounded else MSO_SHAPE.RECTANGLE
    )
    shape = slide.shapes.add_shape(
        resolved_shape, Inches(x), Inches(y), Inches(width), Inches(height)
    )
    if rounded and shape_type is None and len(shape.adjustments) > 0:
        shape.adjustments[0] = radius

    if fill_color:
        shape.fill.solid()
        shape.fill.fore_color.rgb = hex_to_rgb(fill_color)
    else:
        shape.fill.background()

    if border_color:
        shape.line.color.rgb = hex_to_rgb(border_color)
        shape.line.width = Pt(border_pt)
    else:
        shape.line.fill.background()

    return shape


def resolve_text_style(
    fmt,
    default_size,
    default_color,
    default_font,
    default_bold=False,
    default_italic=False,
    default_align=PP_ALIGN.LEFT,
):
    bold = default_bold
    italic = default_italic
    font_size = default_size
    color = default_color
    align = default_align

    if fmt is not None:
        if fmt.bold is not None:
            bold = bool(fmt.bold)
        if fmt.italic is not None:
            italic = bool(fmt.italic)
        if fmt.fontSize is not None and fmt.fontSize > 0:
            font_size = max(10.0, min(72.0, float(fmt.fontSize)))
        if fmt.align in ALIGN_MAP:
            align = ALIGN_MAP[fmt.align]
        if fmt.color and HEX_COLOR_RE.match(fmt.color.strip()):
            color = fmt.color.strip()

    return {
        "bold": bold,
        "italic": italic,
        "fontSize": font_size,
        "color": color,
        "align": align,
        "fontName": default_font,
    }


def get_formatting_obj(slide_data, kind, index=None):
    fmt = getattr(slide_data, "formatting", None)
    if fmt is None:
        return None
    if kind == "title":
        return fmt.title
    if kind == "subtitle":
        return fmt.subtitle
    if kind == "content" and index is not None and fmt.content:
        if 0 <= index < len(fmt.content):
            return fmt.content[index]
    return None


def add_styled_text(
    slide,
    text,
    x,
    y,
    width,
    height,
    style,
    anchor=MSO_ANCHOR.TOP,
    margin_x=0.04,
    margin_y=0.02,
    line_spacing=1.22,
):
    textbox = slide.shapes.add_textbox(
        Inches(x), Inches(y), Inches(width), Inches(height)
    )
    tf = textbox.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    tf.margin_left = Inches(margin_x)
    tf.margin_right = Inches(margin_x)
    tf.margin_top = Inches(margin_y)
    tf.margin_bottom = Inches(margin_y)

    lines = str(text or "").split("\n")
    for idx, line in enumerate(lines):
        paragraph = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        paragraph.alignment = style["align"]
        paragraph.line_spacing = line_spacing

        run = paragraph.add_run()
        run.text = line
        run.font.size = Pt(style["fontSize"])
        run.font.bold = style["bold"]
        run.font.italic = style["italic"]
        run.font.color.rgb = hex_to_rgb(style["color"])
        run.font.name = style["fontName"]

    return textbox


def add_theme_backdrop(slide, theme, layout):
    comp = theme["composition"]
    if comp == "luxe":
        add_rect(
            slide,
            0.26,
            0.26,
            SLIDE_WIDTH_IN - 0.52,
            SLIDE_HEIGHT_IN - 0.52,
            fill_color=None,
            border_color="#102C44",
            border_pt=1.0,
        )
    elif comp == "aurora":
        add_rect(
            slide,
            -1.4,
            -1.4,
            4.8,
            4.8,
            fill_color="#12303B",
            shape_type=MSO_SHAPE.OVAL,
        )
        add_rect(
            slide,
            9.8,
            4.3,
            4.8,
            4.8,
            fill_color="#251F4B",
            shape_type=MSO_SHAPE.OVAL,
        )
    elif comp == "swiss":
        add_rect(slide, 5.05, 0.0, 0.015, SLIDE_HEIGHT_IN, fill_color=theme["divider"])
        add_rect(slide, 0.0, 0.82, SLIDE_WIDTH_IN, 0.015, fill_color=theme["divider"])
    elif comp == "brutalist":
        add_rect(
            slide,
            SLIDE_WIDTH_IN - 0.88,
            0.34,
            0.58,
            0.58,
            fill_color="#111111",
        )
        add_rect(
            slide,
            SLIDE_WIDTH_IN - 0.94,
            0.28,
            0.58,
            0.58,
            fill_color=theme["accentSecondary"],
            border_color=theme["border"],
            border_pt=2.0,
        )
        add_rect(
            slide,
            0.34,
            SLIDE_HEIGHT_IN - 0.62,
            0.28,
            0.28,
            fill_color=theme["accentTertiary"],
        )
    elif comp == "glass":
        add_rect(
            slide,
            -1.0,
            -1.0,
            4.2,
            4.2,
            fill_color="#D9DEFA",
            shape_type=MSO_SHAPE.OVAL,
        )
        add_rect(
            slide,
            10.2,
            0.6,
            4.0,
            4.0,
            fill_color="#F7DAEB",
            shape_type=MSO_SHAPE.OVAL,
        )
    elif comp == "corporate" and layout not in ("cover", "quote"):
        add_rect(slide, 0.0, 0.0, SLIDE_WIDTH_IN, 0.09, fill_color=theme["navy"])
        add_rect(slide, 0.0, 0.09, SLIDE_WIDTH_IN, 0.02, fill_color=theme["accent"])
    elif comp == "creative":
        add_rect(
            slide,
            10.8,
            5.2,
            3.3,
            3.3,
            fill_color="#FBE3D3",
            shape_type=MSO_SHAPE.OVAL,
        )
        add_rect(
            slide,
            12.0,
            0.34,
            0.8,
            0.18,
            fill_color=theme["accentSecondary"],
            rounded=True,
            radius=0.5,
        )
    elif comp == "pastel":
        add_rect(
            slide,
            10.1,
            -1.1,
            4.2,
            4.2,
            fill_color="#F9DFE5",
            shape_type=MSO_SHAPE.OVAL,
        )
        add_rect(
            slide,
            -1.0,
            4.8,
            4.4,
            4.4,
            fill_color="#DCEEE3",
            shape_type=MSO_SHAPE.OVAL,
        )


def add_standard_heading(slide, slide_data, theme, x=0.75, y=0.52, width=11.8):
    title_style = resolve_text_style(
        get_formatting_obj(slide_data, "title"),
        default_size=28,
        default_color=theme["heading"],
        default_font=theme["fontHeading"],
        default_bold=False,
        default_align=PP_ALIGN.LEFT,
    )
    add_styled_text(slide, slide_data.title, x, y, width, 0.72, title_style, line_spacing=1.12)

    if slide_data.subtitle:
        subtitle_style = resolve_text_style(
            get_formatting_obj(slide_data, "subtitle"),
            default_size=14.5,
            default_color=theme["subtitle"],
            default_font=theme["fontBody"],
            default_bold=False,
            default_align=PP_ALIGN.LEFT,
        )
        add_styled_text(
            slide,
            slide_data.subtitle,
            x,
            y + 0.76,
            width,
            0.52,
            subtitle_style,
            line_spacing=1.25,
        )
        return y + 1.45
    return y + 0.95


def create_cover_slide(slide, slide_data, theme):
    comp = theme["composition"]
    title_fmt = get_formatting_obj(slide_data, "title")
    subtitle_fmt = get_formatting_obj(slide_data, "subtitle")

    if comp == "corporate":
        add_rect(slide, 0.0, 0.0, 8.0, SLIDE_HEIGHT_IN, fill_color=theme["navy"])
        add_rect(slide, 0.85, 2.15, 0.8, 0.05, fill_color=theme["accent"])

        title_style = resolve_text_style(
            title_fmt, 38, "#FAF9F5", theme["fontHeading"], default_align=PP_ALIGN.LEFT
        )
        add_styled_text(slide, slide_data.title, 0.85, 2.38, 6.4, 2.0, title_style, line_spacing=1.12)

        if slide_data.subtitle:
            sub_style = resolve_text_style(
                subtitle_fmt, 16, "#CBD5E1", theme["fontBody"], default_align=PP_ALIGN.LEFT
            )
            add_styled_text(slide, slide_data.subtitle, 0.85, 4.45, 6.3, 1.1, sub_style, line_spacing=1.35)

        add_rect(slide, 8.0, 0.0, 0.025, SLIDE_HEIGHT_IN, fill_color=theme["border"])
        add_styled_text(
            slide,
            "EXECUTIVE BRIEF",
            8.55,
            0.55,
            4.2,
            0.4,
            resolve_text_style(None, 10.5, theme["accent"], theme["fontMono"], default_bold=True),
        )
        add_rect(slide, 8.55, 3.4, 4.1, 0.08, fill_color=theme["navy"])
        add_rect(slide, 8.55, 3.65, 2.7, 0.05, fill_color=theme["accent"])
        add_rect(slide, 8.55, 3.87, 1.7, 0.04, fill_color=theme["border"])
        add_styled_text(
            slide,
            "01 // OVERVIEW",
            8.55,
            6.65,
            4.2,
            0.35,
            resolve_text_style(None, 10, theme["muted"], theme["fontMono"]),
        )
        return

    if comp == "swiss":
        add_styled_text(
            slide,
            "00 // COVER",
            0.75,
            0.42,
            3.5,
            0.35,
            resolve_text_style(None, 10.5, theme["accent"], theme["fontMono"], default_bold=True),
        )
        add_rect(slide, SLIDE_WIDTH_IN - 1.05, 0.42, 0.3, 0.3, fill_color=theme["heading"])
        add_rect(slide, 0.75, 2.55, 0.09, 2.75, fill_color=theme["accent"])

        title_style = resolve_text_style(
            title_fmt, 40, theme["heading"], theme["fontHeading"], default_align=PP_ALIGN.LEFT
        )
        add_styled_text(slide, slide_data.title, 1.08, 2.55, 6.9, 2.8, title_style, anchor=MSO_ANCHOR.BOTTOM, line_spacing=1.08)

        if slide_data.subtitle:
            add_rect(slide, 8.35, 3.85, 4.2, 0.02, fill_color=theme["heading"])
            sub_style = resolve_text_style(
                subtitle_fmt, 16.5, theme["subtitle"], theme["fontBody"], default_align=PP_ALIGN.LEFT
            )
            add_styled_text(slide, slide_data.subtitle, 8.35, 4.05, 4.2, 1.3, sub_style, line_spacing=1.35)

        add_rect(slide, 0.75, 6.45, SLIDE_WIDTH_IN - 1.5, 0.015, fill_color=theme["divider"])
        mono_muted = resolve_text_style(None, 9.5, theme["muted"], theme["fontMono"])
        mono_accent = resolve_text_style(None, 9.5, theme["accent"], theme["fontMono"], default_align=PP_ALIGN.RIGHT)
        add_styled_text(slide, "SWISS GRID SYSTEM", 0.75, 6.62, 4.0, 0.35, mono_muted)
        add_styled_text(slide, "EDITION 01", 9.0, 6.62, 3.58, 0.35, mono_accent)
        return

    if comp == "brutalist":
        add_rect(slide, 0.92, 1.58, 11.6, 4.5, fill_color="#111111")
        add_rect(
            slide,
            0.8,
            1.46,
            11.6,
            4.5,
            fill_color=theme["surface"],
            border_color=theme["border"],
            border_pt=2.5,
        )
        add_rect(
            slide,
            1.35,
            1.95,
            1.45,
            0.36,
            fill_color=theme["accentSecondary"],
            border_color=theme["border"],
            border_pt=1.8,
        )
        add_styled_text(
            slide,
            "SLIDE DECK",
            1.35,
            1.97,
            1.45,
            0.32,
            resolve_text_style(None, 9.5, "#111111", theme["fontMono"], default_bold=True, default_align=PP_ALIGN.CENTER),
            anchor=MSO_ANCHOR.MIDDLE,
        )
        title_style = resolve_text_style(
            title_fmt, 38, theme["heading"], theme["fontHeading"], default_bold=True, default_align=PP_ALIGN.LEFT
        )
        add_styled_text(slide, slide_data.title, 1.35, 2.55, 10.5, 1.75, title_style, line_spacing=1.1)
        if slide_data.subtitle:
            sub_style = resolve_text_style(
                subtitle_fmt, 17, theme["subtitle"], theme["fontBody"], default_align=PP_ALIGN.LEFT
            )
            add_styled_text(slide, slide_data.subtitle, 1.35, 4.4, 10.2, 1.0, sub_style, line_spacing=1.35)
        return

    if comp == "luxe":
        add_rect(slide, 0.85, 2.0, 0.65, 0.03, fill_color=theme["accent"])
        add_styled_text(
            slide,
            "PRESENTATION",
            1.68,
            1.88,
            3.0,
            0.3,
            resolve_text_style(None, 10, theme["accent"], theme["fontMono"]),
        )
        title_style = resolve_text_style(
            title_fmt, 39, theme["heading"], theme["fontHeading"], default_align=PP_ALIGN.LEFT
        )
        add_styled_text(slide, slide_data.title, 0.85, 2.35, 7.6, 2.15, title_style, line_spacing=1.1)
        if slide_data.subtitle:
            sub_style = resolve_text_style(
                subtitle_fmt, 16, theme["subtitle"], theme["fontBody"], default_align=PP_ALIGN.LEFT
            )
            add_styled_text(slide, slide_data.subtitle, 0.85, 4.6, 7.5, 1.1, sub_style, line_spacing=1.35)

        add_rect(
            slide,
            8.95,
            1.5,
            3.5,
            4.5,
            fill_color=theme["surface"],
            border_color=theme["border"],
            border_pt=1.0,
            rounded=True,
            radius=0.05,
        )
        add_rect(slide, 9.4, 2.15, 0.65, 0.04, fill_color=theme["accent"])
        add_rect(slide, 9.4, 2.38, 2.5, 0.02, fill_color=theme["divider"])
        add_rect(slide, 9.4, 2.55, 1.8, 0.02, fill_color=theme["divider"])
        return

    if comp in ("aurora", "glass"):
        add_rect(
            slide,
            1.15,
            1.4,
            11.03,
            4.7,
            fill_color=theme["surface"],
            border_color=theme["border"],
            border_pt=1.2,
            rounded=True,
            radius=0.06,
        )
        add_rect(slide, 6.26, 2.05, 0.8, 0.06, fill_color=theme["accent"], rounded=True, radius=0.5)
        title_style = resolve_text_style(
            title_fmt, 38, theme["heading"], theme["fontHeading"], default_align=PP_ALIGN.CENTER
        )
        add_styled_text(slide, slide_data.title, 1.65, 2.35, 10.03, 1.85, title_style, line_spacing=1.12)
        if slide_data.subtitle:
            sub_style = resolve_text_style(
                subtitle_fmt, 16.5, theme["subtitle"], theme["fontBody"], default_align=PP_ALIGN.CENTER
            )
            add_styled_text(slide, slide_data.subtitle, 2.15, 4.35, 9.03, 1.1, sub_style, line_spacing=1.35)
        return

    if comp == "creative":
        add_rect(slide, 0.85, 1.85, 0.48, 0.19, fill_color=theme["accent"], rounded=True, radius=0.5)
        add_rect(slide, 1.47, 1.85, 0.19, 0.19, fill_color=theme["accentSecondary"], shape_type=MSO_SHAPE.OVAL)
        add_rect(slide, 1.80, 1.85, 0.19, 0.19, fill_color=theme["accentTertiary"], shape_type=MSO_SHAPE.OVAL)
        title_style = resolve_text_style(
            title_fmt, 40, theme["heading"], theme["fontHeading"], default_align=PP_ALIGN.LEFT
        )
        add_styled_text(slide, slide_data.title, 0.85, 2.28, 10.2, 2.0, title_style, line_spacing=1.1)
        if slide_data.subtitle:
            add_rect(slide, 0.85, 4.5, 0.06, 0.9, fill_color=theme["accentSecondary"], rounded=True, radius=0.5)
            sub_style = resolve_text_style(
                subtitle_fmt, 17, theme["subtitle"], theme["fontBody"], default_align=PP_ALIGN.LEFT
            )
            add_styled_text(slide, slide_data.subtitle, 1.12, 4.48, 9.6, 1.0, sub_style, line_spacing=1.35)
        return

    # Soft Pastel cover
    add_rect(
        slide,
        1.05,
        1.35,
        11.23,
        4.8,
        fill_color="#FFFDFC",
        border_color=theme["border"],
        border_pt=1.0,
        rounded=True,
        radius=0.07,
    )
    for idx, dot_color in enumerate(["#F3C6CF", "#C7DFD1", "#D8CFF0"]):
        add_rect(
            slide,
            6.26 + idx * 0.34,
            1.95,
            0.16,
            0.16,
            fill_color=dot_color,
            shape_type=MSO_SHAPE.OVAL,
        )
    title_style = resolve_text_style(
        title_fmt, 38, theme["heading"], theme["fontHeading"], default_align=PP_ALIGN.CENTER
    )
    add_styled_text(slide, slide_data.title, 1.6, 2.38, 10.13, 1.85, title_style, line_spacing=1.15)
    if slide_data.subtitle:
        sub_style = resolve_text_style(
            subtitle_fmt, 16, theme["subtitle"], theme["fontBody"], default_align=PP_ALIGN.CENTER
        )
        add_styled_text(slide, slide_data.subtitle, 2.2, 4.4, 8.93, 1.05, sub_style, line_spacing=1.35)


def create_content_slide(slide, slide_data, theme):
    comp = theme["composition"]
    points = slide_data.content or []

    if comp in ("swiss", "luxe"):
        if comp == "swiss":
            add_rect(slide, 0.75, 1.35, 0.32, 0.32, fill_color=theme["accent"])
        else:
            add_rect(slide, 0.75, 1.45, 0.6, 0.03, fill_color=theme["accent"])

        title_style = resolve_text_style(
            get_formatting_obj(slide_data, "title"),
            26,
            theme["heading"],
            theme["fontHeading"],
            default_align=PP_ALIGN.LEFT,
        )
        add_styled_text(slide, slide_data.title, 0.75, 1.82, 4.15, 1.75, title_style, line_spacing=1.14)

        if slide_data.subtitle:
            sub_style = resolve_text_style(
                get_formatting_obj(slide_data, "subtitle"),
                14,
                theme["subtitle"],
                theme["fontBody"],
                default_align=PP_ALIGN.LEFT,
            )
            add_styled_text(slide, slide_data.subtitle, 0.75, 3.65, 4.15, 1.35, sub_style, line_spacing=1.35)

        if not points:
            return

        start_y = 1.25
        avail_h = 5.55
        row_h = min(1.25, avail_h / len(points))
        for idx, point in enumerate(points):
            y = start_y + idx * row_h
            pt_fmt = get_formatting_obj(slide_data, "content", idx)
            pt_style = resolve_text_style(
                pt_fmt, 14.5 if len(points) <= 5 else 13, theme["body"], theme["fontBody"]
            )
            num_style = resolve_text_style(
                None, 12, theme["accent"], theme["fontMono"], default_bold=True
            )
            add_styled_text(
                slide, f"{idx + 1:02d}", 5.45, y + 0.08, 0.55, row_h - 0.16, num_style
            )
            add_styled_text(
                slide, point, 6.08, y + 0.05, 6.45, row_h - 0.12, pt_style, line_spacing=1.3
            )
            if idx < len(points) - 1:
                add_rect(slide, 5.45, y + row_h - 0.04, 7.08, 0.015, fill_color=theme["divider"])
        return

    if comp == "brutalist":
        add_rect(slide, 0.83, 0.58, 11.83, 1.48, fill_color=theme["accentSecondary"])
        add_rect(
            slide,
            0.75,
            0.5,
            11.83,
            1.48,
            fill_color="#111111",
            border_color=theme["border"],
            border_pt=2.0,
        )
        title_style = resolve_text_style(
            get_formatting_obj(slide_data, "title"),
            26,
            "#FFFDF5",
            theme["fontHeading"],
            default_bold=True,
        )
        add_styled_text(slide, slide_data.title, 1.05, 0.66, 11.2, 0.65, title_style)
        if slide_data.subtitle:
            sub_style = resolve_text_style(
                get_formatting_obj(slide_data, "subtitle"),
                13.5,
                "#FDE047",
                theme["fontBody"],
            )
            add_styled_text(slide, slide_data.subtitle, 1.05, 1.32, 11.2, 0.48, sub_style)

        if not points:
            return
        start_y = 2.28
        gap = 0.18
        row_h = min(0.95, (4.7 - gap * max(0, len(points) - 1)) / len(points))
        for idx, point in enumerate(points):
            y = start_y + idx * (row_h + gap)
            add_rect(slide, 0.82, y + 0.06, 11.76, row_h, fill_color="#111111")
            add_rect(
                slide,
                0.75,
                y,
                11.76,
                row_h,
                fill_color=theme["surface"],
                border_color=theme["border"],
                border_pt=1.8,
            )
            add_rect(slide, 0.98, y + (row_h - 0.34) / 2, 0.42, 0.34, fill_color=theme["accent"])
            add_styled_text(
                slide,
                f"{idx + 1:02d}",
                0.98,
                y + (row_h - 0.34) / 2,
                0.42,
                0.34,
                resolve_text_style(None, 10, "#FFFFFF", theme["fontMono"], default_bold=True, default_align=PP_ALIGN.CENTER),
                anchor=MSO_ANCHOR.MIDDLE,
            )
            pt_style = resolve_text_style(
                get_formatting_obj(slide_data, "content", idx),
                14 if len(points) <= 5 else 12.5,
                theme["body"],
                theme["fontBody"],
            )
            add_styled_text(
                slide,
                point,
                1.56,
                y + 0.04,
                10.75,
                row_h - 0.08,
                pt_style,
                anchor=MSO_ANCHOR.MIDDLE,
            )
        return

    # Standard themes: corporate, aurora, glass, creative, pastel
    start_y = add_standard_heading(slide, slide_data, theme)
    if not points:
        return

    avail_h = SLIDE_HEIGHT_IN - start_y - 0.55
    gap = 0.16
    row_h = min(1.02, (avail_h - gap * max(0, len(points) - 1)) / len(points))

    for idx, point in enumerate(points):
        y = start_y + idx * (row_h + gap)
        pt_fmt = get_formatting_obj(slide_data, "content", idx)
        pt_style = resolve_text_style(
            pt_fmt,
            14.5 if len(points) <= 5 else 13,
            theme["body"],
            theme["fontBody"],
        )

        if comp == "corporate":
            add_rect(
                slide,
                0.75,
                y,
                11.83,
                row_h,
                fill_color=theme["surface"],
                border_color=theme["border"],
                border_pt=0.9,
            )
            add_rect(slide, 0.96, y + (row_h - 0.1) / 2, 0.1, 0.1, fill_color=theme["accent"], shape_type=MSO_SHAPE.OVAL)
            text_x = 1.25
        else:
            bg_color = (
                PASTEL_CARD_BG[idx % len(PASTEL_CARD_BG)]
                if comp == "pastel"
                else theme["surface"]
            )
            badge_color = (
                CREATIVE_PALETTE[idx % len(CREATIVE_PALETTE)]
                if comp == "creative"
                else theme["accent"]
            )
            add_rect(
                slide,
                0.75,
                y,
                11.83,
                row_h,
                fill_color=bg_color,
                border_color=theme["border"],
                border_pt=1.0,
                rounded=True,
                radius=0.14,
            )
            if comp == "creative":
                add_rect(
                    slide,
                    0.96,
                    y + (row_h - 0.34) / 2,
                    0.46,
                    0.34,
                    fill_color=badge_color,
                    rounded=True,
                    radius=0.5,
                )
                add_styled_text(
                    slide,
                    f"{idx + 1:02d}",
                    0.96,
                    y + (row_h - 0.34) / 2,
                    0.46,
                    0.34,
                    resolve_text_style(None, 10, "#FFFFFF", theme["fontMono"], default_bold=True, default_align=PP_ALIGN.CENTER),
                    anchor=MSO_ANCHOR.MIDDLE,
                )
                text_x = 1.6
            else:
                add_styled_text(
                    slide,
                    f"{idx + 1:02d}",
                    0.96,
                    y + 0.04,
                    0.44,
                    row_h - 0.08,
                    resolve_text_style(None, 11.5, badge_color, theme["fontMono"], default_bold=True),
                    anchor=MSO_ANCHOR.MIDDLE,
                )
                text_x = 1.5

        add_styled_text(
            slide,
            point,
            text_x,
            y + 0.04,
            12.35 - text_x,
            row_h - 0.08,
            pt_style,
            anchor=MSO_ANCHOR.MIDDLE,
        )


def create_cards_slide(slide, slide_data, theme):
    comp = theme["composition"]
    points = slide_data.content or []
    start_y = add_standard_heading(slide, slide_data, theme)
    if not points:
        return

    cols = 1 if len(points) == 1 else 2
    rows = math.ceil(len(points) / cols)
    margin_x = 0.75
    gap_x = 0.0 if comp == "swiss" else 0.3
    gap_y = 0.0 if comp == "swiss" else 0.25
    total_w = SLIDE_WIDTH_IN - 2 * margin_x
    card_w = (total_w - gap_x * (cols - 1)) / cols
    avail_h = SLIDE_HEIGHT_IN - start_y - 0.55
    card_h = (avail_h - gap_y * max(0, rows - 1)) / rows

    for idx, point in enumerate(points):
        row = idx // cols
        col = idx % cols
        x = margin_x + col * (card_w + gap_x)
        y = start_y + row * (card_h + gap_y)

        if comp == "brutalist":
            fill_bg = BRUTALIST_CARD_BG[idx % len(BRUTALIST_CARD_BG)]
            add_rect(slide, x + 0.06, y + 0.06, card_w, card_h, fill_color="#111111")
            add_rect(
                slide,
                x,
                y,
                card_w,
                card_h,
                fill_color=fill_bg,
                border_color=theme["border"],
                border_pt=2.0,
            )
            add_styled_text(
                slide,
                f"{idx + 1:02d}",
                x + 0.22,
                y + 0.16,
                0.6,
                0.28,
                resolve_text_style(None, 10, "#111111", theme["fontMono"], default_bold=True),
            )
            body_y = y + 0.46
        elif comp == "swiss":
            fill_bg = theme["surfaceAlt"] if idx % 2 == 1 else theme["surface"]
            add_rect(
                slide,
                x,
                y,
                card_w,
                card_h,
                fill_color=fill_bg,
                border_color=theme["heading"],
                border_pt=1.0,
            )
            add_styled_text(
                slide,
                f"{idx + 1:02d}",
                x + 0.24,
                y + 0.18,
                0.6,
                0.28,
                resolve_text_style(None, 10.5, theme["accent"], theme["fontMono"], default_bold=True),
            )
            body_y = y + 0.48
        elif comp == "corporate":
            add_rect(
                slide,
                x,
                y,
                card_w,
                card_h,
                fill_color=theme["surface"],
                border_color=theme["border"],
                border_pt=1.0,
            )
            add_rect(slide, x, y, card_w, 0.06, fill_color=theme["navy"])
            add_styled_text(
                slide,
                f"PILLAR {idx + 1:02d}",
                x + 0.24,
                y + 0.18,
                1.5,
                0.26,
                resolve_text_style(None, 9.5, theme["accent"], theme["fontMono"], default_bold=True),
            )
            body_y = y + 0.46
        else:
            fill_bg = (
                PASTEL_CARD_BG[idx % len(PASTEL_CARD_BG)]
                if comp == "pastel"
                else theme["surface"]
            )
            accent_c = (
                CREATIVE_PALETTE[idx % len(CREATIVE_PALETTE)]
                if comp == "creative"
                else theme["accent"]
            )
            add_rect(
                slide,
                x,
                y,
                card_w,
                card_h,
                fill_color=fill_bg,
                border_color=theme["border"],
                border_pt=1.0,
                rounded=True,
                radius=0.09,
            )
            if comp in ("creative", "luxe"):
                add_rect(slide, x + 0.16, y + 0.04, card_w - 0.32, 0.05, fill_color=accent_c)
            add_styled_text(
                slide,
                f"{idx + 1:02d}",
                x + 0.24,
                y + 0.18,
                0.6,
                0.28,
                resolve_text_style(None, 10.5, accent_c, theme["fontMono"], default_bold=True),
            )
            body_y = y + 0.48

        pt_style = resolve_text_style(
            get_formatting_obj(slide_data, "content", idx),
            14.5 if rows <= 2 else 13,
            theme["body"],
            theme["fontBody"],
        )
        add_styled_text(
            slide,
            point,
            x + 0.24,
            body_y,
            card_w - 0.48,
            card_h - (body_y - y) - 0.16,
            pt_style,
            line_spacing=1.32,
        )


def create_comparison_slide(slide, slide_data, theme):
    comp = theme["composition"]
    points = slide_data.content or []
    start_y = add_standard_heading(slide, slide_data, theme)
    if not points:
        return

    margin_x = 0.75
    total_w = SLIDE_WIDTH_IN - 2 * margin_x
    badge_w = 0.56
    gap = 0.16
    col_w = (total_w - badge_w - 2 * gap) / 2
    row_gap = 0.2
    avail_h = SLIDE_HEIGHT_IN - start_y - 0.55
    row_h = min(1.05, (avail_h - row_gap * max(0, len(points) - 1)) / len(points))
    rounded = comp not in ("swiss", "brutalist", "corporate")
    border_pt = 2.0 if comp == "brutalist" else 1.0

    for idx, point in enumerate(points):
        y = start_y + idx * (row_h + row_gap)
        pt_fmt = get_formatting_obj(slide_data, "content", idx)
        has_split = isinstance(point, str) and "|" in point

        if not has_split:
            add_rect(
                slide,
                margin_x,
                y,
                total_w,
                row_h,
                fill_color=theme["surface"],
                border_color=theme["border"],
                border_pt=border_pt,
                rounded=rounded,
                radius=0.14,
            )
            pt_style = resolve_text_style(pt_fmt, 14, theme["body"], theme["fontBody"])
            add_styled_text(
                slide, point, margin_x + 0.24, y + 0.05, total_w - 0.48, row_h - 0.1, pt_style, anchor=MSO_ANCHOR.MIDDLE
            )
            continue

        left_part, right_part = [p.strip() for p in point.split("|", 1)]

        # Left cell
        if comp == "brutalist":
            add_rect(slide, margin_x + 0.05, y + 0.05, col_w, row_h, fill_color="#111111")
        add_rect(
            slide,
            margin_x,
            y,
            col_w,
            row_h,
            fill_color=theme["surface"],
            border_color=theme["border"],
            border_pt=border_pt,
            rounded=rounded,
            radius=0.14,
        )
        left_style = resolve_text_style(pt_fmt, 13.5, theme["subtitle"], theme["fontBody"])
        add_styled_text(
            slide,
            left_part,
            margin_x + 0.22,
            y + 0.04,
            col_w - 0.44,
            row_h - 0.08,
            left_style,
            anchor=MSO_ANCHOR.MIDDLE,
        )

        # VS pill
        vs_x = margin_x + col_w + gap
        vs_y = y + (row_h - 0.34) / 2
        vs_bg = "#111111" if comp == "brutalist" else theme["accent"]
        vs_fg = "#070B14" if comp in ("luxe", "aurora") else "#FFFFFF"
        add_rect(
            slide,
            vs_x,
            vs_y,
            badge_w,
            0.34,
            fill_color=vs_bg,
            rounded=comp not in ("swiss", "brutalist"),
            radius=0.5,
        )
        add_styled_text(
            slide,
            "VS",
            vs_x,
            vs_y,
            badge_w,
            0.34,
            resolve_text_style(None, 9.5, vs_fg, theme["fontMono"], default_bold=True, default_align=PP_ALIGN.CENTER),
            anchor=MSO_ANCHOR.MIDDLE,
        )

        # Right cell
        right_x = vs_x + badge_w + gap
        if comp == "brutalist":
            add_rect(slide, right_x + 0.05, y + 0.05, col_w, row_h, fill_color="#111111")
        add_rect(
            slide,
            right_x,
            y,
            col_w,
            row_h,
            fill_color=theme["surfaceAlt"],
            border_color=theme["surfaceAltBorder"],
            border_pt=border_pt,
            rounded=rounded,
            radius=0.14,
        )
        right_style = resolve_text_style(pt_fmt, 13.5, theme["heading"], theme["fontBody"])
        add_styled_text(
            slide,
            right_part,
            right_x + 0.22,
            y + 0.04,
            col_w - 0.44,
            row_h - 0.08,
            right_style,
            anchor=MSO_ANCHOR.MIDDLE,
        )


def create_quote_slide(slide, slide_data, theme):
    comp = theme["composition"]
    points = slide_data.content or []
    quote_text = points[0] if points else ""
    quote_fmt = get_formatting_obj(slide_data, "content", 0)
    title_fmt = get_formatting_obj(slide_data, "title")
    sub_fmt = get_formatting_obj(slide_data, "subtitle")

    if comp == "corporate":
        set_slide_background(slide, theme["navy"])
        add_rect(slide, 0.9, 1.45, 0.06, 4.6, fill_color=theme["accent"])
        add_styled_text(
            slide,
            "\u201c",
            1.35,
            1.25,
            1.0,
            0.85,
            resolve_text_style(None, 46, theme["accent"], theme["fontHeading"]),
        )
        if quote_text:
            add_styled_text(
                slide,
                quote_text,
                1.35,
                2.15,
                10.6,
                2.5,
                resolve_text_style(quote_fmt, 25, "#FAF9F5", theme["fontHeading"]),
                line_spacing=1.35,
            )
        add_styled_text(
            slide,
            slide_data.title,
            1.35,
            5.05,
            10.2,
            0.45,
            resolve_text_style(title_fmt, 15, "#FAF9F5", theme["fontBody"], default_bold=True),
        )
        if slide_data.subtitle:
            add_styled_text(
                slide,
                slide_data.subtitle,
                1.35,
                5.52,
                10.2,
                0.42,
                resolve_text_style(sub_fmt, 13, "#CBD5E1", theme["fontBody"]),
            )
        return

    if comp == "brutalist":
        add_rect(slide, 0.96, 1.38, 11.55, 4.9, fill_color="#111111")
        add_rect(
            slide,
            0.85,
            1.28,
            11.55,
            4.9,
            fill_color=theme["accentSecondary"],
            border_color=theme["border"],
            border_pt=2.5,
        )
        if quote_text:
            add_styled_text(
                slide,
                f"\u201c{quote_text}\u201d",
                1.35,
                1.78,
                10.5,
                2.7,
                resolve_text_style(quote_fmt, 24, "#111111", theme["fontHeading"]),
                line_spacing=1.3,
            )
        add_rect(slide, 1.35, 4.75, 5.4, 0.98, fill_color="#111111")
        add_styled_text(
            slide,
            slide_data.title,
            1.55,
            4.86,
            5.0,
            0.4,
            resolve_text_style(title_fmt, 14, "#FFFDF5", theme["fontMono"], default_bold=True),
        )
        if slide_data.subtitle:
            add_styled_text(
                slide,
                slide_data.subtitle,
                1.55,
                5.26,
                5.0,
                0.35,
                resolve_text_style(sub_fmt, 12, "#FDE047", theme["fontBody"]),
            )
        return

    if comp in ("aurora", "glass", "pastel"):
        panel_bg = "#FFFDFC" if comp == "pastel" else theme["surface"]
        add_rect(
            slide,
            0.95,
            1.25,
            11.43,
            5.0,
            fill_color=panel_bg,
            border_color=theme["border"],
            border_pt=1.2,
            rounded=True,
            radius=0.07,
        )
        add_styled_text(
            slide,
            "\u201c",
            1.55,
            1.5,
            1.0,
            0.8,
            resolve_text_style(None, 44, theme["accent"], theme["fontHeading"]),
        )
        if quote_text:
            add_styled_text(
                slide,
                quote_text,
                1.55,
                2.32,
                10.2,
                2.3,
                resolve_text_style(quote_fmt, 24, theme["heading"], theme["fontHeading"]),
                line_spacing=1.35,
            )
        add_styled_text(
            slide,
            slide_data.title,
            1.55,
            4.95,
            10.2,
            0.45,
            resolve_text_style(title_fmt, 15, theme["heading"], theme["fontBody"], default_bold=True),
        )
        if slide_data.subtitle:
            add_styled_text(
                slide,
                slide_data.subtitle,
                1.55,
                5.42,
                10.2,
                0.42,
                resolve_text_style(sub_fmt, 13, theme["subtitle"], theme["fontBody"]),
            )
        return

    if comp == "luxe":
        add_styled_text(
            slide,
            "\u201c",
            6.15,
            1.15,
            1.0,
            0.85,
            resolve_text_style(None, 48, theme["accent"], theme["fontHeading"], default_align=PP_ALIGN.CENTER),
        )
        if quote_text:
            add_styled_text(
                slide,
                quote_text,
                1.25,
                2.05,
                10.83,
                2.55,
                resolve_text_style(quote_fmt, 25, theme["heading"], theme["fontHeading"], default_align=PP_ALIGN.CENTER),
                line_spacing=1.35,
            )
        add_rect(slide, 2.5, 4.82, 8.33, 0.015, fill_color=theme["divider"])
        add_styled_text(
            slide,
            slide_data.title,
            1.5,
            5.05,
            10.33,
            0.45,
            resolve_text_style(title_fmt, 15, theme["heading"], theme["fontBody"], default_bold=True, default_align=PP_ALIGN.CENTER),
        )
        if slide_data.subtitle:
            add_styled_text(
                slide,
                slide_data.subtitle,
                1.5,
                5.5,
                10.33,
                0.42,
                resolve_text_style(sub_fmt, 13, theme["subtitle"], theme["fontBody"], default_align=PP_ALIGN.CENTER),
            )
        return

    # Swiss / Creative left-bar quote
    add_rect(slide, 0.95, 1.5, 0.06, 4.5, fill_color=theme["accent"])
    add_styled_text(
        slide,
        "\u201c",
        1.4,
        1.3,
        1.0,
        0.85,
        resolve_text_style(None, 46, theme["accent"], theme["fontHeading"]),
    )
    if quote_text:
        add_styled_text(
            slide,
            quote_text,
            1.4,
            2.18,
            10.7,
            2.45,
            resolve_text_style(quote_fmt, 24, theme["heading"], theme["fontHeading"]),
            line_spacing=1.35,
        )
    add_styled_text(
        slide,
        slide_data.title,
        1.4,
        4.95,
        10.5,
        0.45,
        resolve_text_style(title_fmt, 15, theme["heading"], theme["fontBody"], default_bold=True),
    )
    if slide_data.subtitle:
        add_styled_text(
            slide,
            slide_data.subtitle,
            1.4,
            5.42,
            10.5,
            0.42,
            resolve_text_style(sub_fmt, 13, theme["subtitle"], theme["fontBody"]),
        )


def create_conclusion_slide(slide, slide_data, theme):
    comp = theme["composition"]
    points = slide_data.content or []

    if comp == "corporate":
        add_rect(slide, 0.0, 0.0, 5.85, SLIDE_HEIGHT_IN, fill_color=theme["navy"])
        add_rect(slide, 0.75, 2.25, 0.7, 0.05, fill_color=theme["accent"])
        add_styled_text(
            slide,
            slide_data.title,
            0.75,
            2.52,
            4.45,
            1.6,
            resolve_text_style(get_formatting_obj(slide_data, "title"), 27, "#FAF9F5", theme["fontHeading"]),
            line_spacing=1.15,
        )
        if slide_data.subtitle:
            add_styled_text(
                slide,
                slide_data.subtitle,
                0.75,
                4.2,
                4.45,
                1.2,
                resolve_text_style(get_formatting_obj(slide_data, "subtitle"), 14, "#CBD5E1", theme["fontBody"]),
                line_spacing=1.35,
            )

        if not points:
            return
        start_y = 1.6
        row_h = min(1.15, 4.8 / len(points))
        for idx, point in enumerate(points):
            y = start_y + idx * row_h
            add_rect(slide, 6.45, y + 0.24, 0.12, 0.12, fill_color=theme["accent"])
            pt_style = resolve_text_style(
                get_formatting_obj(slide_data, "content", idx),
                14.5 if len(points) <= 4 else 13,
                theme["body"],
                theme["fontBody"],
            )
            add_styled_text(slide, point, 6.75, y + 0.08, 5.8, row_h - 0.16, pt_style)
            add_rect(slide, 6.45, y + row_h - 0.04, 6.1, 0.015, fill_color=theme["divider"])
        return

    if comp == "brutalist":
        add_rect(slide, 0.82, 0.57, 11.83, 1.48, fill_color=theme["accentSecondary"])
        add_rect(
            slide,
            0.75,
            0.5,
            11.83,
            1.48,
            fill_color="#111111",
            border_color=theme["border"],
            border_pt=2.0,
        )
        add_styled_text(
            slide,
            slide_data.title,
            1.05,
            0.66,
            11.2,
            0.65,
            resolve_text_style(get_formatting_obj(slide_data, "title"), 26, "#FFFDF5", theme["fontHeading"], default_bold=True),
        )
        if slide_data.subtitle:
            add_styled_text(
                slide,
                slide_data.subtitle,
                1.05,
                1.32,
                11.2,
                0.48,
                resolve_text_style(get_formatting_obj(slide_data, "subtitle"), 13.5, "#FDE047", theme["fontBody"]),
            )
        if not points:
            return
        cols = 1 if len(points) == 1 else 2
        rows = math.ceil(len(points) / cols)
        card_w = (11.83 - 0.28 * (cols - 1)) / cols
        card_h = min(1.5, (4.65 - 0.24 * max(0, rows - 1)) / rows)
        for idx, point in enumerate(points):
            r, c = idx // cols, idx % cols
            x = 0.75 + c * (card_w + 0.28)
            y = 2.35 + r * (card_h + 0.24)
            add_rect(slide, x + 0.05, y + 0.05, card_w, card_h, fill_color="#111111")
            add_rect(slide, x, y, card_w, card_h, fill_color=theme["surface"], border_color=theme["border"], border_pt=2.0)
            pt_style = resolve_text_style(
                get_formatting_obj(slide_data, "content", idx), 14, theme["body"], theme["fontBody"]
            )
            add_styled_text(slide, point, x + 0.22, y + 0.08, card_w - 0.44, card_h - 0.16, pt_style, anchor=MSO_ANCHOR.MIDDLE)
        return

    # Standard conclusion themes
    add_rect(slide, 0.75, 0.45, 11.83, 0.06, fill_color=theme["accent"], rounded=comp != "swiss", radius=0.5)
    start_y = add_standard_heading(slide, slide_data, theme, x=0.75, y=0.68)
    if not points:
        return

    two_col = comp in ("luxe", "pastel") and len(points) > 1
    cols = 2 if two_col else 1
    rows = math.ceil(len(points) / cols)
    gap_x = 0.28
    gap_y = 0.2
    total_w = SLIDE_WIDTH_IN - 1.5
    card_w = (total_w - gap_x * (cols - 1)) / cols
    avail_h = SLIDE_HEIGHT_IN - start_y - 0.55
    card_h = min(1.15, (avail_h - gap_y * max(0, rows - 1)) / rows)

    for idx, point in enumerate(points):
        r, c = idx // cols, idx % cols
        x = 0.75 + c * (card_w + gap_x)
        y = start_y + r * (card_h + gap_y)
        bg = PASTEL_CARD_BG[idx % len(PASTEL_CARD_BG)] if comp == "pastel" else theme["surface"]
        marker = CREATIVE_PALETTE[idx % len(CREATIVE_PALETTE)] if comp == "creative" else theme["accent"]

        add_rect(
            slide,
            x,
            y,
            card_w,
            card_h,
            fill_color=bg,
            border_color=theme["border"],
            border_pt=1.0,
            rounded=comp != "swiss",
            radius=0.12,
        )
        add_rect(slide, x + 0.22, y + (card_h - 0.12) / 2, 0.12, 0.12, fill_color=marker)
        pt_style = resolve_text_style(
            get_formatting_obj(slide_data, "content", idx),
            14 if rows <= 4 else 12.5,
            theme["body"],
            theme["fontBody"],
        )
        add_styled_text(
            slide,
            point,
            x + 0.48,
            y + 0.06,
            card_w - 0.68,
            card_h - 0.12,
            pt_style,
            anchor=MSO_ANCHOR.MIDDLE,
        )


def create_pptx(presentation_data):
    pptx = PptxPresentation()
    pptx.slide_width = Inches(SLIDE_WIDTH_IN)
    pptx.slide_height = Inches(SLIDE_HEIGHT_IN)

    theme = get_theme(getattr(presentation_data, "theme", None))
    blank_layout = pptx.slide_layouts[6]

    for slide_data in presentation_data.slides:
        slide = pptx.slides.add_slide(blank_layout)
        set_slide_background(slide, theme["background"])
        add_theme_backdrop(slide, theme, slide_data.layout)

        layout = slide_data.layout
        if layout == "cover":
            create_cover_slide(slide, slide_data, theme)
        elif layout == "cards":
            create_cards_slide(slide, slide_data, theme)
        elif layout == "comparison":
            create_comparison_slide(slide, slide_data, theme)
        elif layout == "quote":
            create_quote_slide(slide, slide_data, theme)
        elif layout == "conclusion":
            create_conclusion_slide(slide, slide_data, theme)
        else:
            create_content_slide(slide, slide_data, theme)

    output = BytesIO()
    pptx.save(output)
    output.seek(0)
    return output
