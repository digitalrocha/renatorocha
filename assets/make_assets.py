"""Gera o logo (512px) e a imagem Open Graph (1200x630) da marca Renato Rocha."""

from PIL import Image, ImageDraw, ImageFont

INK = (14, 15, 13)
PAPER = (245, 242, 234)
ACID = (199, 240, 74)

FONT_DIR = "fonts"
SORA_600 = f"{FONT_DIR}/Sora-600.ttf"
SORA_700 = f"{FONT_DIR}/Sora-700.ttf"
INTER_400 = f"{FONT_DIR}/Inter-400.ttf"
INTER_500 = f"{FONT_DIR}/Inter-500.ttf"


def draw_monogram(size: int, scale: float = 1.0) -> Image.Image:
    """Quadro lima com o monograma 'R' em tinta."""
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    radius = int(size * 0.22)
    draw.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=ACID)

    u = size / 40.0
    stroke = int(3.6 * u)
    stem_x = 13 * u
    top = 10.5 * u
    mid = 22.3 * u
    bottom = 29.5 * u
    bowl_cx = 19.8 * u
    bowl_cy = 16.4 * u
    bowl_r = 5.9 * u

    # haste + topo do bojo
    draw.line([(stem_x, top), (stem_x, bottom)], fill=INK, width=stroke)
    draw.line([(stem_x, top), (bowl_cx, top)], fill=INK, width=stroke)
    # bojo (meia elipse à direita)
    draw.arc(
        [bowl_cx - bowl_r, bowl_cy - bowl_r, bowl_cx + bowl_r, bowl_cy + bowl_r],
        start=-90,
        end=90,
        fill=INK,
        width=stroke,
    )
    draw.line([(stem_x, bowl_cy + bowl_r), (bowl_cx, bowl_cy + bowl_r)], fill=INK, width=stroke)
    # perna
    draw.line([(17.2 * u, mid), (24.8 * u, bottom)], fill=INK, width=stroke)

    # cantos arredondados nas pontas
    for (x, y) in [(stem_x, top), (stem_x, bottom), (17.2 * u, mid), (24.8 * u, bottom)]:
        r = stroke / 2
        draw.ellipse([x - r, y - r, x + r, y + r], fill=INK)

    return img


def make_logo() -> None:
    logo = draw_monogram(512)
    logo.save("logo.png")
    print("logo.png ok")


def dot_grid(img: Image.Image, step: int = 22, alpha: int = 26) -> None:
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    for y in range(step // 2, img.size[1], step):
        for x in range(step // 2, img.size[0], step):
            draw.ellipse([x, y, x + 1, y + 1], fill=(*PAPER, alpha))
    img.alpha_composite(layer)


def make_og() -> None:
    W, H = 1200, 630
    img = Image.new("RGBA", (W, H), (*INK, 255))
    dot_grid(img)

    # brilho lima sutil no canto inferior esquerdo
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([-260, 330, 320, 900], fill=(*ACID, 18))
    img.alpha_composite(glow)

    draw = ImageDraw.Draw(img)

    # logo + nome
    mark = draw_monogram(58)
    img.alpha_composite(mark, (72, 64))
    draw.text((148, 70), "Renato Rocha", font=ImageFont.truetype(SORA_600, 24), fill=PAPER)
    draw.text(
        (148, 100),
        "GESTÃO DE TRÁFEGO PAGO",
        font=ImageFont.truetype(INTER_500, 12),
        fill=(245, 242, 234, 130),
    )

    # headline
    f_head = ImageFont.truetype(SORA_700, 58)
    draw.text((72, 196), "Tráfego pago que traz", font=f_head, fill=PAPER)
    x = 72
    part1 = "cliente,"
    draw.text((x, 268), part1, font=f_head, fill=PAPER)
    x += draw.textlength(part1, font=f_head) + 14
    draw.text((x, 268), "não só clique.", font=f_head, fill=ACID)

    # subtítulo
    draw.text(
        (72, 372),
        "Google Ads  ·  Meta Ads  ·  TikTok Ads  ·  Landing pages",
        font=ImageFont.truetype(INTER_400, 22),
        fill=(245, 242, 234, 165),
    )

    # selos
    f_badge = ImageFont.truetype(INTER_500, 17)
    badges = ["Top 10 na Workana", "+5 anos de experiência"]
    bx = 72
    for badge in badges:
        tw = draw.textlength(badge, font=f_badge)
        draw.rounded_rectangle(
            [bx, 462, bx + tw + 40, 504], radius=21, outline=(245, 242, 234, 60), width=1
        )
        draw.text((bx + 20, 473), badge, font=f_badge, fill=(245, 242, 234, 200))
        bx += tw + 56

    # monograma grande à direita
    big = draw_monogram(230)
    big = big.rotate(-8, resample=Image.BICUBIC, expand=True)
    img.alpha_composite(big, (930, 150))

    # barra lima no rodapé
    draw.rectangle([0, H - 8, W, H], fill=ACID)

    img.convert("RGB").save("og-image.png", quality=92)
    print("og-image.png ok")


if __name__ == "__main__":
    make_logo()
    make_og()
