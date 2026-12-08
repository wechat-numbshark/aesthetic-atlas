"""Build the complete Aesthetic Atlas JSON catalog & Colab batch manifest."""
from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))

from catalog_data import (
    anime_illustration,
    art_history,
    cinema_photo,
    craft_material,
    digital_ui,
    eastern_heritage,
)
from prompt_engine import build_pro_prompts

BENCHMARK_SCENE_ZH = (
    "黄金暮色下的一座古石拱桥横跨清澈蜿蜒的溪流，桥畔古老垂柳轻拂，"
    "一栋亮着温暖琥珀灯窗的小木屋依偎岸边，远方群山薄雾笼罩，"
    "一位身披斗篷的旅人立于桥上，低头凝望一只好奇的小猫。"
)

BENCHMARK_SCENE_EN = (
    "A serene stone arch bridge crossing a winding clear stream at golden twilight, "
    "a cozy small cottage with a warm glowing amber window nestled beside an ancient weeping willow tree, "
    "distant misty mountains under an expressive twilight sky, "
    "a lone cloaked traveler standing on the bridge looking down at a small curious cat"
)

CATEGORIES = [
    {
        "id": "art-history",
        "nameZh": "西方艺术史与建筑",
        "nameEn": "Western Art History",
        "description": "从古希腊陶瓶、古罗马、哥特、巴洛克、洛可可到印象派、梵高、包豪斯与波普，看懂西方 2500 年审美进化链。",
        "accent": "#B88A44",
    },
    {
        "id": "eastern-heritage",
        "nameZh": "东方与世界传统美学",
        "nameEn": "Eastern & World Heritage",
        "description": "宋代水墨与青绿山水、敦煌壁画、青花瓷、浮世绘、侘寂、波斯细密画与世界古文明图腾。",
        "accent": "#2E6A60",
    },
    {
        "id": "craft-material",
        "nameZh": "手作、材质与微缩工艺",
        "nameEn": "Craft & Tactile Materials",
        "description": "毛线钩织、羊毛毡、多层立体剪纸灯箱、黏土定格、移轴微缩、Risograph、玻璃琉璃与刺绣肌理。",
        "accent": "#C86A4A",
    },
    {
        "id": "anime-illustration",
        "nameZh": "动画、漫画与插画流派",
        "nameEn": "Animation & Illustration",
        "description": "宫崎骏吉卜力、上美影水墨/剪纸、新海诚、蜘蛛侠纵横宇宙、双城之战、清线欧漫、像素与潮流插画。",
        "accent": "#4F6DF5",
    },
    {
        "id": "cinema-photo",
        "nameZh": "电影美学与摄影色调",
        "nameEn": "Cinema & Photography",
        "description": "王家卫、韦斯·安德森、维伦纽瓦、黑色电影、赛博朋克、太阳朋克、柯达/富士胶片与红外摄影。",
        "accent": "#D93829",
    },
    {
        "id": "digital-ui",
        "nameZh": "数字艺术与网页 UI 体系",
        "nameEn": "Digital 3D & Web UI",
        "description": "瑞士网格、液态玻璃、毛玻璃、新粗野主义、Bento 便当盒、Linear 暗黑、Apple 极简与等距 3D。",
        "accent": "#7C5CFF",
    },
]

ERAS = [
    {"id": "ancient", "nameZh": "古典与古文明", "range": "公元前–公元 5 世纪", "summary": "秩序、比例、拱券、青铜与神圣平面符号的源头"},
    {"id": "medieval", "nameZh": "中世纪与宋唐盛世", "range": "6–15 世纪", "summary": "哥特花窗、敦煌重彩、宋代水墨留白与波斯细密画"},
    {"id": "renaissance", "nameZh": "文艺复兴", "range": "1420–1600", "summary": "焦点透视诞生、人文觉醒、达·芬奇渐隐法与威尼斯浓彩"},
    {"id": "17c-18c", "nameZh": "巴洛克、洛可可与浮世绘", "range": "1600–1800", "summary": "戏剧明暗反叛理性，洛可可粉彩轻盈享乐，江户浮世绘盛放"},
    {"id": "19c", "nameZh": "浪漫、印象与新艺术", "range": "1800–1900", "summary": "摄影术冲击写实，莫奈解放光线、梵高点燃笔触、穆夏编织藤蔓"},
    {"id": "early-20c", "nameZh": "现代主义大爆发", "range": "1900–1945", "summary": "立体主义打碎视角、Art Deco 摩登黑金、包豪斯奠定现代设计"},
    {"id": "mid-20c", "nameZh": "战后设计与波普黄金期", "range": "1945–1975", "summary": "瑞士网格、上美影水墨动画、波普丝网与中世纪现代主义"},
    {"id": "late-20c", "nameZh": "赛博、胶片与动画黄金代", "range": "1975–2000", "summary": "吉卜力、王家卫、赛博朋克、City Pop、16-bit 像素与孟菲斯"},
    {"id": "2000s-2010s", "nameZh": "千禧数字与拟物浪潮", "range": "2000–2015", "summary": "Y2K 液态金属、Frutiger Aero 玻璃水珠、蒸汽波与经典拟物"},
    {"id": "contemporary", "nameZh": "当代混合与空间计算", "range": "2015–2026", "summary": "蜘蛛侠 2.5D、毛线/粘土触觉、Bento、Linear 暗黑与液态玻璃"},
]

SCENARIOS = [
    {"id": "brand-web", "nameZh": "品牌官网 / 产品着陆页", "subtitle": "建立高级品牌辨识度与信任感", "hint": "推荐：Apple 极简、Bento、编辑部杂志风、新中式极简"},
    {"id": "tech-saas", "nameZh": "AI 产品 / SaaS / 开发者工具", "subtitle": "专业、清晰、科技前沿感", "hint": "推荐：Linear 暗黑、液态玻璃、瑞士网格、清透浅色便当盒"},
    {"id": "healing-video", "nameZh": "治愈系 / 慢生活 / 旅行短视频", "subtitle": "情绪安抚、高完播率与收藏欲", "hint": "推荐：宫崎骏、毛线钩织、立体剪纸灯箱、柯达胶片、莫奈"},
    {"id": "guofeng-drama", "nameZh": "国风短剧 / 东方文旅 / 传统文化", "subtitle": "高级东方审美，告别廉价土味", "hint": "推荐：宋代水墨、青绿山水、敦煌壁画、上美影水墨、新中式"},
    {"id": "cyber-motion", "nameZh": "高燃卡点 / 潮酷大片 / 科技发布", "subtitle": "强视觉冲击、节奏张力与未来感", "hint": "推荐：赛博朋克、蜘蛛侠 2.5D、合成波、重庆 8D 赛博"},
    {"id": "editorial-blog", "nameZh": "深度内容 / 播客 / 书籍 / 个人志", "subtitle": "知性、耐读、高文化品味", "hint": "推荐：暖纸张 Notion、纽约客水彩、木刻版画、复古大报"},
    {"id": "kids-craft", "nameZh": "可爱手作 / 萌系 IP / 亲子绘本", "subtitle": "软萌触觉、高亲和力与童真趣味", "hint": "推荐：毛线钩织、羊毛毡、黏土定格、潮玩盲盒、卡哇伊"},
    {"id": "luxury-fashion", "nameZh": "高奢 / 香氛 / 酒店 / 时尚画册", "subtitle": "稀缺感、戏剧光影与经典仪式感", "hint": "推荐：巴洛克、洛可可、Art Deco、暗黑奢侈品、黑漆螺钿"},
    {"id": "game-world", "nameZh": "游戏世界观 / 漫剧 / 奇幻概念", "subtitle": "强世界观沉浸感与独特美术辨识", "hint": "推荐：双城之战、魂系暗黑、塞尔达水粉、16-bit 像素、等距 3D"},
    {"id": "poster-visual", "nameZh": "吸睛海报 / 封面缩略图 / 潮流视觉", "subtitle": "3 秒抓住眼球的高图形辨识度", "hint": "推荐：Risograph、新粗野主义、浮世绘、波普、国家公园招贴"},
]


def hex_brightness(hex_color: str) -> float:
    h = hex_color.lstrip("#")
    if len(h) != 6:
        return 128.0
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    return 0.299 * r + 0.587 * g + 0.114 * b


def derive_ui_tokens(item: dict, cat_id: str) -> dict:
    if "uiTokens" in item:
        return item["uiTokens"]
    p0, p1, p2, p3, p4 = item["palette"]
    is_dark = hex_brightness(p0) < 115
    if is_dark:
        bg = p0
        card_bg = p1 if hex_brightness(p1) < 130 else "#1B1B1F"
        text = "#F6F3EC"
        muted = "rgba(246, 243, 236, 0.72)"
        accent = p3 if hex_brightness(p3) > 95 else p2
        accent_text = "#121212" if hex_brightness(accent) > 145 else "#FFFFFF"
        border = f"1px solid {accent}44"
        shadow = "0 12px 28px rgba(0, 0, 0, 0.35)"
    else:
        bg = p0
        card_bg = "#FFFFFF" if hex_brightness(p0) < 245 else "#FAF8F4"
        text = "#181715"
        muted = "#5E5A54"
        accent = p2 if hex_brightness(p2) < 195 else p3
        accent_text = "#FFFFFF" if hex_brightness(accent) < 155 else "#181715"
        border = f"1px solid {p1 if hex_brightness(p1) > 150 else '#D9D3C7'}"
        shadow = "0 8px 24px rgba(24, 23, 21, 0.06)"

    font = "serif" if cat_id in ("art-history", "eastern-heritage") else "sans"
    if item["id"] in ("bauhaus", "de-stijl", "constructivism", "swiss-international", "pop-art", "op-art", "memphis"):
        font = "sans"
    if item["id"] in ("pixel-16bit", "blueprint-cyan-drafting"):
        font = "mono"

    radius = "4px"
    pattern = "paper"
    if cat_id == "craft-material":
        radius = "14px"
        pattern = "paper"
    elif cat_id == "anime-illustration":
        radius = "12px"
        pattern = "none"
    elif cat_id == "cinema-photo":
        radius = "4px"
        pattern = "none"
    elif cat_id == "eastern-heritage":
        radius = "2px"
        pattern = "paper"
    elif cat_id == "art-history":
        radius = "2px"
        pattern = "gold-frame" if item["motionPreset"] == "gold-shimmer" else "paper"

    return {
        "bg": bg,
        "cardBg": card_bg,
        "text": text,
        "muted": muted,
        "accent": accent,
        "accentText": accent_text,
        "border": border,
        "radius": radius,
        "shadow": shadow,
        "font": font,
        "pattern": pattern,
    }


def build_video_prompt(item: dict) -> str:
    preset_motion = {
        "gold-shimmer": "Slow reverent dolly-in across the stone arch bridge as warm golden candlelight flickers subtly in the cottage window and gentle twilight dust motes drift through sculpted museum light, smooth continuous cinema motion.",
        "ink-flow": "Gentle poetic drift camera gliding forward over the tranquil stream while soft atmospheric mist and translucent washes curl organically around distant mountain silhouettes and weeping willow tendrils.",
        "paper-float": "Subtle multi-plane parallax camera glide revealing crisp depth layers from foreground willow branches to the stone bridge, warm cottage glow, and layered twilight peaks, delicate tactile motion.",
        "cel-breeze": "Warm gentle breeze rippling the clear stream reflections, softly swaying hanging weeping willow leaves and drifting painted twilight clouds while the curious cat turns its head slightly on the bridge.",
        "film-grain": "Slow steady 35mm cinematic tracking push-in along the stream bank with organic subtle film grain, gently flickering amber cottage light reflected on moving ripples, poetic atmospheric stillness.",
        "neon-scan": "Smooth low-angle push-in over the wet reflective bridge with shimmering neon light reflections dancing across water ripples, fine mist drifting through atmospheric light beams, crisp kinetic depth.",
        "glass-refract": "Slow graceful orbital camera glide catching luminous specular edge reflections, shimmering prismatic caustics dancing softly across the water surface, ethereal smooth spatial motion.",
        "tactile-breathe": "Gentle intimate macro push-in with subtle shallow focus breathing, tiny ripples sparkling in the stream, cozy cottage lamp glowing warmly while the miniature cat blinks gently.",
    }
    motion = preset_motion.get(item["motionPreset"], preset_motion["cel-breeze"])
    return f"{item['nameEn']} style. {motion} Locked visual style, zero sudden cuts, no morphing."


def build_ui_prompt(item: dict, tokens: dict) -> str:
    pal = ", ".join(item["palette"])
    return (
        f"请为我设计并实现一个【{item['nameZh']}（{item['nameEn']}）】风格的现代化网页界面：\n"
        f"1. 色彩体系：背景 {tokens['bg']}，卡片 {tokens['cardBg']}，主文字 {tokens['text']}，强调色 {tokens['accent']}（完整参考色盘：{pal}）。\n"
        f"2. 视觉肌理与材质：{item['texture']}；光影特征：{item['lighting']}。\n"
        f"3. 排版与组件规范：字体方向采用「{item['typography']}」，圆角 {tokens['radius']}，边框 {tokens['border']}，阴影 {tokens['shadow']}。\n"
        f"4. 构图节奏：{item['composition']}。\n"
        f"5. 适用定位：{item['webUi']}；注意避免：{item['avoid']}。"
    )


def main() -> None:
    grouped = [
        ("art-history", art_history.STYLES),
        ("eastern-heritage", eastern_heritage.STYLES),
        ("craft-material", craft_material.STYLES),
        ("anime-illustration", anime_illustration.STYLES),
        ("cinema-photo", cinema_photo.STYLES),
        ("digital-ui", digital_ui.STYLES),
    ]

    img_dir = ROOT / "public" / "images" / "styles"
    depth_dir = ROOT / "public" / "images" / "depth"
    video_dir = ROOT / "public" / "videos" / "styles"
    img_dir.mkdir(parents=True, exist_ok=True)
    depth_dir.mkdir(parents=True, exist_ok=True)
    video_dir.mkdir(parents=True, exist_ok=True)

    seen_ids: set[str] = set()
    all_entries: list[dict] = []

    for cat_id, raw_list in grouped:
        for item in raw_list:
            sid = item["id"]
            if sid in seen_ids:
                raise ValueError(f"Duplicate style id: {sid}")
            seen_ids.add(sid)

            tokens = derive_ui_tokens(item, cat_id)
            pro_prompts = build_pro_prompts(
                item=item,
                tokens=tokens,
                cat_id=cat_id,
                benchmark_scene_en=BENCHMARK_SCENE_EN,
                benchmark_scene_zh=BENCHMARK_SCENE_ZH,
            )

            img_png = img_dir / f"{sid}.png"
            img_webp = img_dir / f"{sid}.webp"
            img_jpg = img_dir / f"{sid}.jpg"
            has_img = img_png.exists() or img_webp.exists() or img_jpg.exists()
            img_ext = "webp" if img_webp.exists() else ("jpg" if img_jpg.exists() else "png")

            depth_file = depth_dir / f"{sid}.png"
            video_file = video_dir / f"{sid}.mp4"

            entry = {
                "id": sid,
                "nameZh": item["nameZh"],
                "nameEn": item["nameEn"],
                "category": cat_id,
                "subCategory": item["subCategory"],
                "era": item["era"],
                "yearStart": item["yearStart"],
                "yearLabel": item["yearLabel"],
                "origin": item["origin"],
                "tagline": item["tagline"],
                "evolution": item["evolution"],
                "parents": item.get("parents", []),
                "children": item.get("children", []),
                "masters": item.get("masters", []),
                "palette": item["palette"],
                "visualDna": {
                    "texture": item["texture"],
                    "lighting": item["lighting"],
                    "composition": item["composition"],
                    "typography": item["typography"],
                },
                "useCases": {
                    "video": item["video"],
                    "image": item["image"],
                    "webUi": item["webUi"],
                    "avoid": item["avoid"],
                    "scenarios": item.get("scenarios", ["brand-web"]),
                },
                "uiTokens": tokens,
                "motionPreset": item["motionPreset"],
                "prompts": pro_prompts,
                "flagship": bool(item.get("flagship", False)),
                "hasImage": has_img,
                "hasDepth": depth_file.exists(),
                "hasVideo": video_file.exists(),
                "imagePath": f"/images/styles/{sid}.{img_ext}",
                "depthPath": f"/images/depth/{sid}.png",
                "videoPath": f"/videos/styles/{sid}.mp4",
            }
            all_entries.append(entry)

    # Normalize lineage links so only valid IDs remain and make parent/child symmetric
    valid_ids = {e["id"] for e in all_entries}
    by_id = {e["id"]: e for e in all_entries}
    for e in all_entries:
        e["parents"] = [p for p in e["parents"] if p in valid_ids and p != e["id"]]
        e["children"] = [c for c in e["children"] if c in valid_ids and c != e["id"]]
    for e in all_entries:
        for p in e["parents"]:
            if e["id"] not in by_id[p]["children"]:
                by_id[p]["children"].append(e["id"])
        for c in e["children"]:
            if e["id"] not in by_id[c]["parents"]:
                by_id[c]["parents"].append(e["id"])

    generated_count = sum(1 for e in all_entries if e["hasImage"])
    flagship_count = sum(1 for e in all_entries if e["flagship"])

    catalog = {
        "version": "1.0.0",
        "benchmarkSceneZh": BENCHMARK_SCENE_ZH,
        "benchmarkSceneEn": BENCHMARK_SCENE_EN,
        "totalCount": len(all_entries),
        "generatedImageCount": generated_count,
        "categories": CATEGORIES,
        "eras": ERAS,
        "scenarios": SCENARIOS,
        "styles": all_entries,
    }

    out_json = ROOT / "src" / "data" / "styles.json"
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(catalog, ensure_ascii=False, indent=2), encoding="utf-8")

    # Export clean Colab batch manifest
    manifest = [
        {
            "id": e["id"],
            "nameZh": e["nameZh"],
            "category": e["category"],
            "flagship": e["flagship"],
            "hasImage": e["hasImage"],
            "prompt": e["prompts"]["image"],
            "videoPrompt": e["prompts"]["video"],
        }
        for e in all_entries
    ]
    out_manifest = ROOT / "scripts" / "batch_prompts.json"
    out_manifest.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    print(
        f"[OK] Built catalog: {len(all_entries)} styles "
        f"({flagship_count} flagship, {generated_count} images present) -> {out_json}"
    )
    for cat in CATEGORIES:
        cnt = sum(1 for e in all_entries if e["category"] == cat["id"])
        print(f"  - {cat['id']}: {cnt} styles")


if __name__ == "__main__":
    main()
