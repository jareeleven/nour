# -*- coding: utf-8 -*-
"""
Transforms the trilingual story source (scripts/data/nour-histoires-source.json
— FR/AR/EN, 40 stories with theme/niveau/titre/texte/morale) into the app's
stories.json schema: { id, theme, niveau, icon, title{fr,ar,en}, text{fr,ar,en},
morale{fr,ar,en} }.

Re-run this after editing scripts/data/nour-histoires-source.json (e.g. to add
a next batch of stories) to refresh stories/stories.json and the app's bundled
copy in one step.
"""
import json, os

SRC = "/home/claude/nour-repo/scripts/data/nour-histoires-source.json"
OUT = "/home/claude/nour-repo/stories"
OUT_APP = "/home/claude/nour-repo/apps/web-prototype/src/stories"
os.makedirs(OUT, exist_ok=True)
os.makedirs(OUT_APP, exist_ok=True)

# Icon assigned per story id, based on its subject. Falls back to a
# theme-level icon for any story id not explicitly listed (e.g. future
# additions to the source file).
ICONS = {
    "hist-01": "🐑", "hist-02": "🌱", "hist-03": "🍞", "hist-04": "🐕",
    "hist-05": "🌳", "hist-06": "🦁", "hist-07": "🏞️", "hist-08": "🐣",
    "hist-09": "🧓", "hist-10": "🌲", "hist-11": "🏺", "hist-12": "🐱",
    "hist-13": "🌾", "hist-14": "🐢", "hist-15": "🦌", "hist-16": "🐟",
    "hist-17": "👑", "hist-18": "🐜", "hist-19": "🫒", "hist-20": "🐪",
    "hist-21": "🧵", "hist-22": "🏛️", "hist-23": "🐴", "hist-24": "💧",
    "hist-25": "🚶", "hist-26": "🥣", "hist-27": "🦅", "hist-28": "🐝",
    "hist-29": "🤫", "hist-30": "💰", "hist-31": "🧣", "hist-32": "🦔",
    "hist-33": "🌷", "hist-34": "🏃", "hist-35": "📦", "hist-36": "🐏",
    "hist-37": "🏫", "hist-38": "⛲", "hist-39": "🔨", "hist-40": "🪨",
}
THEME_FALLBACK_ICON = {
    "sagesse": "🦉", "valeurs": "⚖️", "humanite": "🤝",
    "nature": "🌿", "animaux": "🐾",
}

with open(SRC, encoding="utf-8") as f:
    source = json.load(f)

stories = []
for h in source["histoires"]:
    stories.append({
        "id": h["id"],
        "theme": h["theme"],
        "niveau": h["niveau"],  # "6-9" or "9-13", source-language age band
        "icon": ICONS.get(h["id"], THEME_FALLBACK_ICON.get(h["theme"], "📖")),
        "title": h["titre"],
        "text": h["texte"],
        "morale": h["morale"],
    })

with open(os.path.join(OUT, "stories.json"), "w", encoding="utf-8") as f:
    json.dump(stories, f, ensure_ascii=False, indent=2)
with open(os.path.join(OUT_APP, "stories.json"), "w", encoding="utf-8") as f:
    json.dump(stories, f, ensure_ascii=False, indent=2)

print(f"Wrote {len(stories)} trilingual stories (stories/ + app copy).")
