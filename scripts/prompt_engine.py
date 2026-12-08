#!/usr/bin/env python3
"""
Pro-Grade 4-Track Prompt Engineering Engine for Aesthetic Atlas (350 Visual Styles).
Generates deeply structured, platform-ready, subject-swappable prompts for:
  1) AI Image Generation (English Flux/Midjourney/Nano Banana + Chinese 即梦/豆包 + Style-Locked Negative Prompt)
  2) AI Video Direction (English Veo 3/Flow/Runway/LTX + Chinese 可灵/即梦/海螺 Director Shot Sheet)
  3) Web/App UI Design System Prompt (Cursor/v0/Claude/Lovable production-grade prompt with anti-slop guardrails)
  4) Ready-to-Paste CSS :root Design Tokens & Surface Materiality Recipe
"""
from __future__ import annotations

import colorsys
import re

SUBJECT_TOKEN = "{{SUBJECT}}"
PRODUCT_TOKEN = "{{PRODUCT}}"

PIGMENT_ANCHORS: list[tuple[tuple[int, int, int], str, str]] = [
    ((248, 245, 238), "porcelain ivory", "象牙白"),
    ((255, 255, 255), "gallery white", "画廊纯白"),
    ((228, 217, 198), "warm parchment cream", "暖羊皮纸米"),
    ((240, 210, 215), "pastel blush rose", "洛可可柔粉"),
    ((217, 128, 114), "terracotta coral", "赤陶珊瑚"),
    ((188, 56, 44), "vermilion crimson", "朱砂绯红"),
    ((118, 28, 36), "deep burgundy lacquer", "深酒红漆"),
    ((235, 178, 92), "warm gilded amber", "鎏金琥珀"),
    ((212, 165, 68), "antique ochre gold", "古董赭金"),
    ((244, 214, 118), "sunlit champagne gold", "香槟暖金"),
    ((155, 112, 68), "aged bronze umber", "古铜暖褐"),
    ((96, 68, 48), "espresso walnut brown", "深胡桃棕"),
    ((142, 172, 128), "soft sage celadon", "青瓷灰绿"),
    ((64, 118, 86), "mineral malachite green", "石绿松柏"),
    ((34, 72, 62), "deep pine jade", "深松青绿"),
    ((158, 198, 212), "powder cerulean blue", "天青柔蓝"),
    ((78, 128, 166), "slate indigo blue", "靛青雾蓝"),
    ((34, 76, 146), "cobalt ultramarine", "钴蓝群青"),
    ((24, 42, 78), "midnight Prussian blue", "午夜普鲁士蓝"),
    ((46, 208, 224), "electric cyan glow", "电光青霓虹"),
    ((232, 62, 162), "vibrant neon magenta", "赛博洋红"),
    ((136, 98, 214), "luminous violet", "暮紫流光"),
    ((94, 74, 118), "dusty twilight plum", "暮色烟紫"),
    ((168, 166, 160), "cool stone gray", "石雕冷灰"),
    ((84, 82, 78), "charcoal ink gray", "炭墨深灰"),
    ((22, 21, 20), "obsidian ink black", "玄墨黑"),
]


def hex_to_pigments(palette: list[str]) -> tuple[str, str]:
    """Map 5 HEX codes into evocative painter's pigment names (EN & ZH) for image models."""
    en_names: list[str] = []
    zh_names: list[str] = []
    for hx in palette:
        h = hx.lstrip("#")
        if len(h) != 6:
            continue
        r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
        # Check extreme saturation/lightness first for crispness
        best = min(
            PIGMENT_ANCHORS,
            key=lambda a: (a[0][0] - r) ** 2 + (a[0][1] - g) ** 2 + (a[0][2] - b) ** 2,
        )
        if best[1] not in en_names:
            en_names.append(best[1])
            zh_names.append(best[2])
    return ", ".join(en_names), "、".join(zh_names)

SCENE_CLAUSE_RE = re.compile(
    r"\b("
    r"bridge|bridges|cottage|cottages|willow|willows|traveler|traveller|cat|cats|"
    r"stream|riverbank|amber window|glowing window|lit window|stitched window|"
    r"hooded figure|cloaked|stone arch|twilight landscape|twilight bridge"
    r")\b",
    re.IGNORECASE,
)

LEAD_SCENE_PHRASE_RE = re.compile(
    r"\b(interpretation of|reimagining|transforming|depicting|featuring a serene|of the twilight|of the stone)\b.*$",
    re.IGNORECASE,
)

# Category-specific camera/medium optics, negative prompts, and video cinematography
CATEGORY_PROFILES: dict[str, dict[str, str]] = {
    "art-history": {
        "opticsEn": "Museum-grade archival fine art photography, authentic traditional pigment layering and canvas/panel surface tactility, balanced gallery lighting with sculptural tonal depth, masterful historical brushwork discipline",
        "opticsZh": "博物馆馆藏级名画质感，保留真实传统颜料层理、画布/木板/灰泥肌理与经典明暗层次，杜绝廉价现代数码平滑磨皮感",
        "negative": "modern digital airbrush, smooth plastic 3D CGI, neon cyberpunk glow, anime eyes, glossy stock vector, flat over-sharpened HDR, watermark, signature, text, frame border clutter, deformed anatomy",
        "mjFlags": "--ar 4:3 --stylize 250 --v 6.1",
        "videoLensEn": "50mm prime archival museum lens, deliberate slow reverent dolly-in",
        "videoLensZh": "50mm 古典中焦定焦镜头，克制而庄重的缓慢前推（Dolly-in）",
        "audioEn": "Quiet resonant chamber strings, soft distant breeze, timeless gallery stillness",
        "audioZh": "低沉克制的室内乐弦乐与极轻的自然微风声，营造跨越世纪的静谧仪式感",
        "motionCurve": "cubic-bezier(0.22, 1, 0.36, 1)",
        "motionDuration": "420ms",
        "motionFeel": "克制庄重的博物馆翻页与柔和渐显动效，避免浮夸弹跳",
        "layoutRhythm": "经典黄金分割 / 12列编辑部画册栅格，大留白（≥35%），主视觉与文字说明呈策展级呼吸感",
    },
    "eastern-heritage": {
        "opticsEn": "Authentic Eastern fine-art medium fidelity, delicate mineral pigment or graded ink absorption into aged Xuan paper / silk / lacquer ground, poetic negative space (liubai), disciplined calligraphic line cadence",
        "opticsZh": "纯正东方传统媒介还原，呈现宣纸/绢本/矿彩/漆器的真实吸墨与晕染层次，讲究“计白当黑”的诗意留白与气韵生动",
        "negative": "western thick oil impasto, harsh neon RGB saturation, glossy 3D plastic CGI, western comic ink, cluttered crowded composition, modern flat corporate vector, text, watermark, blurry artifacts",
        "mjFlags": "--ar 4:3 --stylize 300 --v 6.1",
        "videoLensEn": "Poetic horizontal scroll-drift camera (35mm equivalent), ultra-smooth floating glide",
        "videoLensZh": "如展卷般的 35mm 水平横移与轻盈前推运镜，节奏舒缓如呼吸",
        "audioEn": "Delicate guqin/bamboo flute harmonic overtones, gentle water trickle, soft wind through leaves",
        "audioZh": "空灵清雅的古琴/箫声泛音，辅以轻柔溪流与风拂枝叶声",
        "motionCurve": "cubic-bezier(0.25, 0.8, 0.25, 1)",
        "motionDuration": "500ms",
        "motionFeel": "如墨迹晕开、卷轴舒展般的柔缓过渡，克制留白、无生硬突兀切换",
        "layoutRhythm": "不对称留白布局（东方山水式虚实相生），可用竖排点缀标签与细线边框建立雅致秩序",
    },
    "craft-material": {
        "opticsEn": "Macro 90mm f/2.8 tabletop diorama photography, razor-sharp physical material micro-texture (visible fibers, grain, pores, paper edges, or clay fingerprints), realistic shallow depth of field, cozy practical miniature studio lighting",
        "opticsZh": "90mm f/2.8 微距实体微缩摄影质感，肉眼可见纤维绒毛/卡纸切边/手捏指纹/釉面气孔等真实触觉细节，浅景深奶油虚化与柔和棚拍轮廓光",
        "negative": "smooth plastic CGI, airbrushed flat digital painting, sterile vector illustration, glossy videogame render, uncanny photoreal skin, harsh fluorescent lighting, text, watermark, low resolution",
        "mjFlags": "--ar 4:3 --stylize 200 --style raw --v 6.1",
        "videoLensEn": "Macro 85mm f/2.8 miniature slider push-in with subtle focus pull and physical stop-motion charm",
        "videoLensZh": "85mm f/2.8 微距滑轨缓慢推近，带轻微焦点呼吸感与实体手作定格温度",
        "audioEn": "Soft tactile foley (warm room tone, delicate wool/paper rustle, cozy acoustic music box or plucked strings)",
        "audioZh": "温暖治愈的拟音细节（极轻的织物/纸张沙沙声、暖室环境音与轻柔原声木吉他/八音盒）",
        "motionCurve": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "motionDuration": "320ms",
        "motionFeel": "轻柔微弹的手作触觉反馈（卡片轻微上浮与微倾斜），传递温暖亲和力",
        "layoutRhythm": "圆润模块卡片与清晰触感分区，适当留出展示材质细节的大图视窗，避免冰冷高密度表格",
    },
    "anime-illustration": {
        "opticsEn": "High-craft 2D theatrical animation / artbook illustration quality, expressive deliberate line-weight variation, rich painterly background-to-character color separation, luminous atmospheric sky & rim lighting, unmistakable artistic signature",
        "opticsZh": "院线级二维动画原画 / 精装画集插画质感，线条粗细富有表现力，手绘水粉/赛璐珞光影分离通透，空气透视与高光氛围拉满",
        "negative": "photorealistic 3D skin pores, uncanny CGI render, muddy desaturated brown shadows, stiff generic clip-art, bad anatomy, extra limbs, messy AI artifacts, text, watermark, logo",
        "mjFlags": "--ar 16:9 --stylize 350 --niji 6",
        "videoLensEn": "2D theatrical anime multi-plane camera pan & gentle zoom, crisp sakuga atmospheric timing",
        "videoLensZh": "院线动画级多图层视差推镜与柔和平移，保留手绘动画的空气感与帧率韵律",
        "audioEn": "Nostalgic piano & warm orchestral swell, summer breeze rustling foliage, crisp poetic ambience",
        "audioZh": "清澈抒情的钢琴与弦乐铺底，夹带微风拂叶、远方鸟鸣或细雨环境音",
        "motionCurve": "cubic-bezier(0.16, 1, 0.3, 1)",
        "motionDuration": "280ms",
        "motionFeel": "清脆灵动的轻快入场与流畅视差层次，强调角色/画作的叙事聚焦感",
        "layoutRhythm": "视觉故事主导型布局：首屏强氛围插画主视觉 + 清晰卡片流，避免过重企业风表单干扰沉浸感",
    },
    "cinema-photo": {
        "opticsEn": "Shot on 35mm anamorphic cinema optics at T2.0, authentic photochemical film grain and organic highlight halation, deliberate director-calibrated color grading, rich atmospheric depth and motivated practical lighting",
        "opticsZh": "35mm 变形宽银幕电影镜头（T2.0）实拍质感，具备真实胶片颗粒、高光自然光晕（Halation）与导演级精调色域，前中后景光影纵深感极强",
        "negative": "flat overlit TV soap-opera lighting, cheap smartphone oversharpening, garish fake HDR, cartoon outline, plastic AI skin, sterile corporate stock photo, text, watermark, subtitle bars",
        "mjFlags": "--ar 16:9 --stylize 220 --style raw --v 6.1",
        "videoLensEn": "35mm anamorphic cinema Steadicam tracking push-in, measured 24fps filmic motion cadence",
        "videoLensZh": "35mm 变形宽银幕斯坦尼康平滑推轨（24fps 电影帧率质感），焦平面丝滑过渡",
        "audioEn": "Cinematic atmospheric score, subtle analog tape warmth, immersive spatial environmental foley",
        "audioZh": "极具电影空间感的环境拟音与克制氛围配乐，突出画面情绪张力",
        "motionCurve": "cubic-bezier(0.19, 1, 0.22, 1)",
        "motionDuration": "460ms",
        "motionFeel": "电影镜头般的缓慢减速入场（Expo-out）与暗房胶片淡入淡出节奏",
        "layoutRhythm": "宽银幕电影画幅主导（16:9 / 2.39:1 视觉锚点），极简导航与沉浸式大片感分镜滚动",
    },
    "digital-ui": {
        "opticsEn": "Award-winning contemporary digital art direction and spatial design rendering, razor-sharp geometric precision, calibrated micro-contrast, refined optical glass / matte architectural material balance, zero visual noise",
        "opticsZh": "国际设计大奖级当代数字艺术与空间界面美学，几何比例精准克制、微对比度与材质光反射高度考究，现代感与高级秩序感兼备",
        "negative": "dated 2010s glossy web bevels, chaotic cluttered composition, illegible garish gradients, muddy low-contrast colors, cheesy generic stock 3D clip-art, blurry edges, watermark, random gibberish text",
        "mjFlags": "--ar 16:9 --stylize 180 --style raw --v 6.1",
        "videoLensEn": "Ultra-smooth motion-controlled 3D orbital glide, crisp 60fps spatial parallax and clean specular light sweep",
        "videoLensZh": "高精度数控轨道平滑环绕与 60fps 空间视差推移，捕捉材质边缘流光与清爽层次",
        "audioEn": "Minimalist warm electronic ambient pulse, crisp subtle UI glass/click micro-textures",
        "audioZh": "极简高级的现代电子氛围铺底，点缀清脆克制的空间质感音效",
        "motionCurve": "cubic-bezier(0.2, 0, 0, 1)",
        "motionDuration": "220ms",
        "motionFeel": "干脆利落的现代系统级微交互（精准态变、清晰聚焦环、毫秒级响应不拖泥带水）",
        "layoutRhythm": "现代模块化 12 列栅格 / Bento 信息卡片体系，严格遵循 8px 间距基准与清晰视觉层级",
    },
}

# Material-specific dynamic physics for AI video generation
MOTION_PHYSICS: dict[str, dict[str, str]] = {
    "gold-shimmer": {
        "physicsEn": "Warm directional museum light glides gently across gilded edges, carved relief contours, and warm amber highlights; subtle dust motes drift slowly through sunbeams while shadows breathe with painterly stillness",
        "physicsZh": "温暖定向光沿鎏金边缘与雕刻肌理缓缓掠过，光束中浮尘轻盈漂浮，明暗层次在静谧中呈现雕塑般呼吸感",
    },
    "ink-flow": {
        "physicsEn": "Translucent atmospheric mist and pale ink-wash clouds drift organically across layered negative space; water reflections ripple softly while delicate branches sway in a whisper-quiet breeze",
        "physicsZh": "半透明云雾与淡墨烟岚在留白深处自然舒卷，水面轻起涟漪，枝叶随清风微拂，保持水墨宣纸质感不糊化",
    },
    "paper-float": {
        "physicsEn": "Crisp multi-plane parallax subtly separates foreground, midground, and background layers; soft backlit warmth pulses gently through translucent edges while cast layer shadows shift with geometric precision",
        "physicsZh": "前中后多图层产生清脆的立体景深视差，暖色背光在边缘柔漫透射，层间自然投影随镜头微移精准变化",
    },
    "cel-breeze": {
        "physicsEn": "A nostalgic warm breeze ripples across water and grass, swaying hanging foliage, drifting hand-painted clouds, and stirring fabric folds with authentic 2D theatrical animation rhythm",
        "physicsZh": "温柔清风拂过水面、草木与衣角，手绘积云缓慢漂移，画面保持通透的二维动画色彩分离与赛璐珞线条清晰度",
    },
    "film-grain": {
        "physicsEn": "Organic 35mm film grain shimmers subtly across rich shadows and warm practical lights; reflections dance gently on ripples while soft atmospheric haze deepens foreground-to-background cinematic separation",
        "physicsZh": "真实 35mm 胶片细颗粒在暗部与暖光源间自然呼吸，水面反光轻颤，空气薄雾强化电影级景深与情绪余韵",
    },
    "neon-scan": {
        "physicsEn": "Vibrant luminous reflections shimmer across wet reflective surfaces, fine mist drifts lazily through volumetric colored light beams, subtle holographic accents pulse smoothly without chaotic flicker",
        "physicsZh": "高对比霓虹光影在潮湿镜面与水波上流动折射，薄雾穿过丁达尔彩色光束，科技光效节奏稳定、无杂乱频闪",
    },
    "glass-refract": {
        "physicsEn": "Luminous specular highlights sweep smoothly across translucent optical glass contours, casting soft prismatic caustics and aurora reflections across surrounding surfaces with liquid silky fluidity",
        "physicsZh": "清透高光沿液态玻璃与晶体曲面丝滑游走，在表面折射出柔和棱镜焦散与微光涟漪，整体如液态光学雕塑般流畅",
    },
    "tactile-breathe": {
        "physicsEn": "Intimate tactile micro-motion brings the handcrafted miniature world to life: tiny fibers and soft surfaces catch warm rim light as gentle breeze ripples handmade textures with stop-motion warmth",
        "physicsZh": "温暖微距视角下，手作材质纤维/毛绒/黏土表面在逆光轮廓中呈现柔和微动态，细节真实可触、充满治愈定格温度",
    },
}


def extract_pure_style_dna(item: dict) -> str:
    """
    Extract pure transferable visual style DNA from item['prompt'], stripping hardcoded
    benchmark-scene nouns (bridge/cottage/willow/cat/stream) so users can drop ANY
    custom subject into the prompt with zero subject collision.
    """
    raw = item.get("prompt", "").strip()
    # Remove em-dash inline benchmark enumerations like "—the stone arch bridge, ... tiny crochet cat—"
    cleaned = re.sub(r"—[^—]*—", " ", raw)
    # Remove trailing "of the stone bridge..." / "reimagining the twilight bridge scene"
    clauses = [c.strip() for c in re.split(r"[,;]", cleaned) if c.strip()]

    pure_clauses: list[str] = []
    for cl in clauses:
        if SCENE_CLAUSE_RE.search(cl):
            # Try rescuing pure style prefix before "reimagining/transforming/of the..."
            trimmed = LEAD_SCENE_PHRASE_RE.sub("", cl).strip(" ,.-—:")
            if trimmed and len(trimmed) >= 18 and not SCENE_CLAUSE_RE.search(trimmed):
                pure_clauses.append(trimmed)
            continue
        pure_clauses.append(cl)

    dna = ", ".join(pure_clauses)
    dna = re.sub(r"\s{2,}", " ", dna).strip(" ,.")

    # Guarantee rich style anchor even if original prompt was tightly coupled to the scene
    if len(dna) < 40:
        dna = f"{item['nameEn']} authentic visual aesthetic, distinctive medium craft and color harmony"
    elif item["nameEn"].split("(")[0].strip().lower() not in dna.lower():
        dna = f"{item['nameEn']} aesthetic, {dna}"

    return dna


def derive_font_stack(item: dict, tokens: dict, cat_id: str) -> dict[str, str]:
    """Return concrete, production-ready Google Fonts + CJK font stacks tailored to the style."""
    font_kind = tokens.get("font", "sans")
    sub = item.get("subCategory", "")
    name_zh = item.get("nameZh", "")

    if font_kind == "mono":
        return {
            "display": "'JetBrains Mono', 'Space Grotesk', 'Noto Sans SC', monospace",
            "body": "'Inter', 'JetBrains Mono', 'Noto Sans SC', sans-serif",
            "note": "等宽数据标签 + 极简无衬线正文（开启 tabular-nums 数字对齐）",
        }
    if font_kind == "serif":
        if cat_id == "eastern-heritage":
            return {
                "display": "'Noto Serif SC', 'Songti SC', 'Cormorant Garamond', serif",
                "body": "'LXGW WenKai', 'Noto Serif SC', 'Source Han Serif SC', serif",
                "note": "宋明体/楷韵展示标题 + 雅致长文衬线正文，拉大行高（1.8）与留白",
            }
        return {
            "display": "'Playfair Display', 'Cormorant Garamond', 'Noto Serif SC', serif",
            "body": "'Source Serif 4', 'Inter', 'Noto Sans SC', serif",
            "note": "高对比古典展示衬线主标题 + 高可读现代衬线/无衬线正文（标题紧字距 -0.02em）",
        }
    # Sans-serif nuanced by craft/playful vs Swiss/tech
    if cat_id == "craft-material" or any(k in (sub + name_zh) for k in ["可爱", "萌", "毛", "黏土", "绘本", "卡通"]):
        return {
            "display": "'Plus Jakarta Sans', 'Fredoka', 'PingFang SC', 'Noto Sans SC', sans-serif",
            "body": "'Plus Jakarta Sans', 'PingFang SC', 'Noto Sans SC', sans-serif",
            "note": "亲和圆润现代无衬线体，字重柔和（600/500），避免生硬尖锐折角",
        }
    return {
        "display": "'Space Grotesk', 'Inter', 'Noto Sans SC', sans-serif",
        "body": "'Inter', 'PingFang SC', 'Noto Sans SC', sans-serif",
        "note": "高精度几何/现代无衬线体系，通过极大字号阶梯（64px / 24px / 14px / 11px）建立秩序",
    }


def derive_surface_recipe_zh(tokens: dict) -> str:
    pat = tokens.get("pattern", "none")
    recipes = {
        "glass": "半透明多层毛玻璃 / 液态光学表面（`backdrop-filter: blur(20px) saturate(160%)` + 1px 顶部高光内描边 `inset 0 1px 0 rgba(255,255,255,0.35)` + 柔和环境弥散投影）",
        "grid": "精密 1px 建筑/瑞士网格底纹（`background-size: 28px 28px` 极低透明度线格）+ 锐利直角分割线，零多余模糊阴影",
        "dots": "复古印刷/波普点阵微底纹（`radial-gradient` 细腻网点肌理）+ 清晰色块分区",
        "paper": "温润美术纸/宣纸微颗粒肌理（SVG `feTurbulence` 2%-4% 柔和噪点叠加）+ 极克制的细边描线，杜绝纯白 #FFFFFF 刺眼底色",
        "brutal": "新粗野主义 2px–3px 纯黑硬边框 + 零模糊实心偏移阴影（`4px 4px 0 #111`），点击时触发物理按压位移（`translate(2px, 2px)`）",
        "scanline": "深邃暗黑画布 + 极细 CRT 扫描线/微光网格层（透明度 ≤6%），高饱和强调色仅用于主操作与核心数据焦点",
        "gold-frame": "古典画廊双层细框与低饱和鎏金细线装饰（`1px solid` 搭配内缩装饰线），严格克制面积避免土豪金堆砌",
        "none": "纯净低噪点现代画布表面，依靠细腻的明度阶梯、1px 柔和边框与精准留白建立高级感",
    }
    return recipes.get(pat, recipes["none"])


def build_pro_prompts(
    item: dict,
    tokens: dict,
    cat_id: str,
    benchmark_scene_en: str,
    benchmark_scene_zh: str,
) -> dict[str, str]:
    """Compile all 7 pro-grade prompt & token artifacts for a style entry."""
    profile = CATEGORY_PROFILES.get(cat_id, CATEGORY_PROFILES["art-history"])
    motion = MOTION_PHYSICS.get(item["motionPreset"], MOTION_PHYSICS["cel-breeze"])
    pure_dna = extract_pure_style_dna(item)
    fonts = derive_font_stack(item, tokens, cat_id)
    surface_zh = derive_surface_recipe_zh(tokens)

    pal_list = item["palette"]
    pal_str = ", ".join(pal_list)
    pigments_en, pigments_zh = hex_to_pigments(pal_list)
    masters_str = "、".join(item.get("masters", [])[:3]) or item["nameZh"]

    # 1. Benchmark Image Prompt (preserved for Colab batch generation & exact scene reproduction)
    image_benchmark = (
        f"{item['prompt']}. Subject scene: {benchmark_scene_en}. "
        "Masterpiece aesthetic clarity, rich authentic medium craft, 4:3 framing, zero text, zero watermark, zero frame border clutter."
    )

    # 2. Pro Universal English Image Prompt (with {{SUBJECT}} live-swap token)
    image_pro_en = (
        f"[Subject] {SUBJECT_TOKEN}.\n"
        f"[Style & Medium Lock] Rendered strictly in {pure_dna}.\n"
        f"[Optics & Craft] {profile['opticsEn']}.\n"
        f"[Color Grading] Curated pigment harmony of {pigments_en}, with balanced tonal hierarchy and authentic light-to-shadow roll-off.\n"
        f"[Quality Lock] Cohesive gallery-grade composition, intricate authentic surface craft, crisp focal hierarchy, zero text, zero watermark.\n"
        f"[Recommended Params] {profile['mjFlags']}"
    )

    # 3. Pro Universal Chinese Image Prompt (for 即梦 / 豆包 / 可灵 / 通义万相, with {{SUBJECT}})
    comp_zh = item["composition"]
    if any(k in comp_zh for k in ["拱桥", "小猫", "小屋", "溪流", "桥"]):
        comp_line = f"借鉴「{comp_zh}」的景深与构图秩序，并自然适配当前新主体。"
    else:
        comp_line = f"{comp_zh}。"

    image_pro_zh = (
        f"【画面主体】{SUBJECT_TOKEN}\n"
        f"【风格定调】严格采用「{item['nameZh']}（{item['nameEn']}）」视觉美学——{item['tagline']} 参考美学谱系：{masters_str}（源自{item['origin']}，{item['yearLabel']}）。\n"
        f"【材质与笔触】{item['texture']}。\n"
        f"【光影与氛围】{item['lighting']}。\n"
        f"【构图与视角】{comp_line}\n"
        f"【色彩配方】主色调锁定为「{pigments_zh}」和谐色系（参考色盘：{pal_str}），主次分明、告别脏灰。\n"
        f"【媒介画质】{profile['opticsZh']}；画面纯净无文字、无水印、无多余边框杂物。"
    )

    # 4. Tailored Negative Prompt
    negative_prompt = profile["negative"]

    # 5. Pro Director-Grade English Video Prompt (Veo 3 / Flow Omni / Runway Gen-4 / Kling / LTX)
    video_pro_en = (
        f"[Style & Medium Lock] Strict {pure_dna} — preserve authentic physical medium texture on every frame without drifting into generic CGI.\n"
        f"[Camera Choreography] {profile['videoLensEn']}; smooth, continuous single-take 5-second cinema shot with deliberate easing.\n"
        f"[Subject & Scene] {SUBJECT_TOKEN}.\n"
        f"[Material & Environment Physics] {motion['physicsEn']}.\n"
        f"[Coherence Lock] Locked lighting continuity, consistent surface craft, zero morphing, zero flicker, no sudden cuts, zero text.\n"
        f"[Audio / Foley Mood] {profile['audioEn']}."
    )

    # 6. Pro Director-Grade Chinese Video Prompt (可灵 / 即梦 / 海螺 / Seedance)
    video_pro_zh = (
        f"【画面主体】{SUBJECT_TOKEN}\n"
        f"【风格介质锁定】全程严格锁定「{item['nameZh']}」的材质与色彩（{item['texture']}），禁止中途漂移为廉价写实 3D 或光滑塑料感。\n"
        f"【镜头与运镜】{profile['videoLensZh']}；5 秒一镜到底丝滑运镜，节奏从容稳定。\n"
        f"【材质物理微动态】{motion['physicsZh']}。\n"
        f"【光影与声音氛围】保持「{item['lighting']}」的连续光感；建议配乐与环境音：{profile['audioZh']}。\n"
        f"【稳定性约束】严禁主体变形、画面频闪、突然跳切与乱码文字。"
    )

    # 7. Production-Grade Web / App UI System Prompt (Cursor / v0 / Claude / Lovable / Stitch)
    ui_pro_prompt = (
        f"# 角色与美学总监指令\n"
        f"你是一位擅长将艺术史与实体材质美学转译为现代数字体验的首席设计总监与前端架构师。\n"
        f"请为【{PRODUCT_TOKEN}】设计并实现一套完整的「{item['nameZh']}（{item['nameEn']}）」风格现代化响应式网页界面。\n"
        f"> 核心审美精髓：{item['tagline']}（灵感谱系：{masters_str}）。请提炼其色彩比例、材质肌理与排版秩序，转化为高可用性的当代数字产品，切忌生硬堆砌复古贴图。\n\n"
        f"## 1. 色彩系统与 60-30-10 表面层级\n"
        f"- 主画布背景（60%）：`{tokens['bg']}`\n"
        f"- 卡片与容器表面（30%）：`{tokens['cardBg']}`\n"
        f"- 主文字 / 次级说明文字：`{tokens['text']}` / `{tokens['muted']}`（确保正文对比度 ≥ 4.5:1）\n"
        f"- 视觉强调色与主按钮（10%）：`{tokens['accent']}`（按钮文字 `{tokens['accentText']}`）\n"
        f"- 风格完整参考五色盘：`{pal_str}`\n\n"
        f"## 2. 排版系统与字体搭配\n"
        f"- 字体方向：{item['typography']}\n"
        f"- 推荐字体栈：Display 标题 `{fonts['display']}`；正文 `{fonts['body']}`\n"
        f"- 层级规范：{fonts['note']}；建立清晰字号阶梯（Hero 48–64px / 区块标题 24–32px / 正文 15–16px / 元标签 11–12px）。\n\n"
        f"## 3. 材质肌理与组件规范\n"
        f"- 视觉肌理参考：{item['texture']}\n"
        f"- 光影与层次参考：{item['lighting']}\n"
        f"- 组件基础令牌：圆角 `{tokens['radius']}` · 边框 `{tokens['border']}` · 阴影 `{tokens['shadow']}`\n"
        f"- 表面实现技法：{surface_zh}\n\n"
        f"## 4. 布局架构与空间节奏\n"
        f"- 构图原则：{item['composition']}\n"
        f"- 栅格与留白：{profile['layoutRhythm']}\n"
        f"- 推荐场景定位：{item['webUi']}\n\n"
        f"## 5. 微动效与交互手感\n"
        f"- 缓动曲线：`{profile['motionCurve']}`（常规交互时长 `{profile['motionDuration']}`）\n"
        f"- 动效气质：{profile['motionFeel']}\n\n"
        f"## 6. 避坑与反套路红线（Anti-Slop Guardrails）\n"
        f"- 场景禁忌：{item['avoid']}\n"
        f"- 严禁套用千篇一律的紫蓝渐变 SaaS 模板、严禁使用低对比度灰字、严禁在无依据处滥用圆角与发光特效。\n\n"
        f"## 7. 交付输出\n"
        f"请直接输出包含完整 `:root` 设计令牌、Hero 首屏、核心功能展示区与交互组件的高保真响应式代码（React + Tailwind CSS 或单文件 HTML/CSS）。"
    )

    # 7b. Production-Grade English Web / App UI System Prompt (for international users)
    ui_pro_prompt_en = (
        f"# Role & Art Direction Mandate\n"
        f"Act as a Principal Design Director and Frontend Architect skilled at translating art-historical and tactile aesthetics into refined modern digital products.\n"
        f"Design and build a responsive web interface for [{PRODUCT_TOKEN}] strictly inspired by **{item['nameEn']}**.\n"
        f"> Aesthetic Essence: Translate the palette proportions, surface materiality ({pure_dna}), and typographic rhythm into crisp contemporary usability—never literal tacky clipart.\n\n"
        f"## 1. 60-30-10 Color & Surface Hierarchy\n"
        f"- Primary Canvas (60%): `{tokens['bg']}`\n"
        f"- Elevated Card / Surface (30%): `{tokens['cardBg']}`\n"
        f"- Primary / Muted Ink: `{tokens['text']}` / `{tokens['muted']}` (maintain WCAG AA >= 4.5:1 contrast)\n"
        f"- Accent / Primary CTA (10%): `{tokens['accent']}` (CTA ink `{tokens['accentText']}`)\n"
        f"- Curated 5-Color Reference Palette: `{pal_str}` ({pigments_en})\n\n"
        f"## 2. Typography & Hierarchy\n"
        f"- Display Stack: `{fonts['display']}`\n"
        f"- Body Stack: `{fonts['body']}`\n"
        f"- Establish clear editorial scale (Hero 48–64px / Section 24–32px / Body 15–16px / Micro Meta 11–12px).\n\n"
        f"## 3. Surface Materiality & Component Tokens\n"
        f"- Radius: `{tokens['radius']}` | Border: `{tokens['border']}` | Shadow: `{tokens['shadow']}` | Surface Pattern: `{tokens.get('pattern', 'none')}`\n"
        f"- Motion Signature: `{profile['motionCurve']}` ({profile['motionDuration']})\n\n"
        f"## 4. Anti-Slop Guardrails\n"
        f"- Avoid generic purple-gradient SaaS templates, low-contrast gray text, muddy shadows, or off-style decorative clutter.\n\n"
        f"## 5. Deliverable\n"
        f"Output clean, production-ready responsive code (React + Tailwind CSS or standalone HTML/CSS) including `:root` design tokens, Hero section, feature grid, and tactile hover states."
    )

    # 8. Ready-to-Paste CSS :root Design Tokens
    ui_tokens_css = (
        f"/* Aesthetic Atlas Design Tokens — {item['nameZh']} ({item['nameEn']}) */\n"
        f":root {{\n"
        f"  --atlas-bg: {tokens['bg']};\n"
        f"  --atlas-surface: {tokens['cardBg']};\n"
        f"  --atlas-ink: {tokens['text']};\n"
        f"  --atlas-ink-muted: {tokens['muted']};\n"
        f"  --atlas-accent: {tokens['accent']};\n"
        f"  --atlas-accent-ink: {tokens['accentText']};\n"
        f"  --atlas-border: {tokens['border']};\n"
        f"  --atlas-radius: {tokens['radius']};\n"
        f"  --atlas-shadow: {tokens['shadow']};\n"
        f"  --atlas-font-display: {fonts['display']};\n"
        f"  --atlas-font-body: {fonts['body']};\n"
        f"  --atlas-ease: {profile['motionCurve']};\n"
        f"  --atlas-duration: {profile['motionDuration']};\n"
        f"  /* Curated 5-Color Style Palette */\n"
        f"  --atlas-p1: {pal_list[0]};\n"
        f"  --atlas-p2: {pal_list[1]};\n"
        f"  --atlas-p3: {pal_list[2]};\n"
        f"  --atlas-p4: {pal_list[3]};\n"
        f"  --atlas-p5: {pal_list[4]};\n"
        f"}}\n\n"
        f".atlas-surface-card {{\n"
        f"  background: var(--atlas-surface);\n"
        f"  color: var(--atlas-ink);\n"
        f"  border: var(--atlas-border);\n"
        f"  border-radius: var(--atlas-radius);\n"
        f"  box-shadow: var(--atlas-shadow);\n"
        f"  transition: transform var(--atlas-duration) var(--atlas-ease),\n"
        f"              box-shadow var(--atlas-duration) var(--atlas-ease);\n"
        f"}}"
    )

    return {
        "image": image_benchmark,
        "imageCore": item["prompt"],
        "imageStyleDna": pure_dna,
        "imageProEn": image_pro_en,
        "imageProZh": image_pro_zh,
        "negative": negative_prompt,
        "mjFlags": profile["mjFlags"],
        "video": video_pro_en.replace(SUBJECT_TOKEN, benchmark_scene_en),
        "videoProEn": video_pro_en,
        "videoProZh": video_pro_zh,
        "ui": ui_pro_prompt,
        "uiEn": ui_pro_prompt_en,
        "uiTokensCss": ui_tokens_css,
    }
