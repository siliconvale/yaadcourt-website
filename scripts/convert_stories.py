#!/usr/bin/env python3
"""Convert Brandon Pruitt markdown drafts into src/data/stories.ts."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LIVE_TEXT = (ROOT / "LIVE_YOUTUBE_IDS.txt").read_text(encoding="utf-8")
LIVE = set(re.findall(r"[A-Za-z0-9_-]{11}", LIVE_TEXT))

META = {
    "ep1-rural-school-bus-programme": {
        "episodeNumber": 1,
        "publishedAt": "2026-12-20",
        "readTimeMinutes": 12,
        "category": "National Debate",
        "tags": ["education", "transport", "public policy", "episode-1"],
        "heroImage": "/assets/vrpcV_dSm4w_maxresdefault.jpg",
        "heroAlt": "Yaad Court Episode 1 — Rural School Bus Programme",
        "youtubeVideoId": "vrpcV_dSm4w",
        "exhibitDir": "ep1",
        "shorts": [
            {
                "id": "short-bus",
                "title": "72% Broken Down? Jamaica's Yellow School Bus Clash",
                "youtubeId": "TvFvB1MDBlk",
            }
        ],
    },
    "ep2-cham-im-done-protest-or-line-too-far": {
        "episodeNumber": 2,
        "publishedAt": "2026-12-24",
        "readTimeMinutes": 16,
        "category": "National Debate",
        "tags": ["dancehall", "culture", "free speech", "episode-2"],
        "heroImage": "/assets/ozKXCUQBck4_maxresdefault.jpg",
        "heroAlt": "Yaad Court Episode 2 — Cham's I'm Done debate",
        "youtubeVideoId": "ozKXCUQBck4",
        "exhibitDir": "ep2",
        "shorts": [],
    },
    "ep3-police-killings-safer-jamaica": {
        "episodeNumber": 3,
        "publishedAt": "2026-12-27",
        "readTimeMinutes": 20,
        "category": "National Debate",
        "tags": [
            "police",
            "body cameras",
            "crime",
            "accountability",
            "episode-3",
        ],
        "heroImage": "/assets/gSf7p-2vXdM_maxresdefault.jpg",
        "heroAlt": "Yaad Court Episode 3 — 271 Killed by Police",
        "youtubeVideoId": "gSf7p-2vXdM",
        "exhibitDir": "ep3",
        "shorts": [
            {
                "id": "short-ep3-drama",
                "title": "Watch What Happens During a Police Confrontation (No Cameras)",
                "youtubeId": "XLsqSJsLLC8",
            },
            {
                "id": "short-ic-s01",
                "title": "How Police Body Cameras Actually Work",
                "youtubeId": "vwX5PrSJ5tk",
            },
        ],
    },
    "info-corner-police-body-cameras": {
        "episodeNumber": 0,
        "publishedAt": "2026-12-26",
        "readTimeMinutes": 8,
        "category": "Info Corner",
        "tags": ["police", "body cameras", "info-corner"],
        "heroImage": "/assets/ptCdeJse_vA_maxresdefault.jpg",
        "heroAlt": "Yaad Court Info Corner — How Police Body Cameras Work",
        "youtubeVideoId": "ptCdeJse_vA",
        "exhibitDir": "info-corner",
        "shorts": [],
    },
}


def ts_string(value: str) -> str:
    return "'" + value.replace("\\", "\\\\").replace("'", "\\'") + "'"


def emit(value, indent: int = 0) -> str:
    pad = "  " * indent
    if isinstance(value, str):
        return ts_string(value)
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, (int, float)):
        return str(value)
    if isinstance(value, list):
        if not value:
            return "[]"
        lines = [f"{pad}  {emit(item, indent + 1)}," for item in value]
        return "[\n" + "\n".join(lines) + f"\n{pad}]"
    if isinstance(value, dict):
        lines = [f"{pad}  {key}: {emit(val, indent + 1)}," for key, val in value.items()]
        return "{\n" + "\n".join(lines) + "\n" + pad + "}"
    raise TypeError(type(value))


def parse_frontmatter(raw: str) -> tuple[dict[str, str], str]:
    match = re.match(r"^---\n(.*?)\n---\n(.*)$", raw, re.S)
    if not match:
        raise ValueError("Missing frontmatter")
    meta: dict[str, str] = {}
    for line in match.group(1).splitlines():
        if ":" not in line:
            continue
        key, val = line.split(":", 1)
        val = val.strip()
        if val.startswith('"') and val.endswith('"'):
            val = val[1:-1].replace('\\"', '"')
        meta[key.strip()] = val
    return meta, match.group(2)


def parse_exhibits(section: str, exhibit_dir: str) -> list[dict]:
    items: list[dict] = []
    sequential = 0
    for chunk in re.split(r"\n### ", section)[1:]:
        if re.match(r"(?i)Licence note", chunk):
            continue
        title_line = chunk.split("\n", 1)[0].strip()
        if exhibit_dir == "ep2" and re.search(r"Exhibit A\b", title_line):
            continue  # watermarked Exhibit A intentionally omitted
        if exhibit_dir == "ep3" and re.search(r"Exhibit\s+[HM]\b", title_line):
            continue  # faces of private individuals — held back

        file_m = re.search(r"\*\*File:\*\*\s*`([^`]+)`", chunk)
        label_m = re.search(r"\*\*Label:\*\*\s*(.+)", chunk)
        caption_m = re.search(r"\*\*Caption:\*\*\s*(.+)", chunk)
        source_m = re.search(
            r"\*\*Source attribution:\*\*\s*([\s\S]*?)(?=\n\n|\n### |\n## |$)",
            chunk,
        )
        if not (file_m and label_m and caption_m and source_m):
            raise ValueError(f"Incomplete exhibit in {exhibit_dir}: {title_line}")

        image_name = Path(file_m.group(1)).name
        if image_name.lower().endswith(".png"):
            image_name = image_name[:-4] + ".jpg"
        image = f"/assets/exhibits/{exhibit_dir}/{image_name}"
        abs_path = ROOT / "public" / image.lstrip("/")
        if not abs_path.exists():
            raise FileNotFoundError(image)

        label_text = label_m.group(1).strip()
        letter_m = re.match(r"Exhibit\s+([A-Z]+\d*)\b", title_line) or re.match(
            r"Exhibit\s+([A-Z]+\d*)\b", label_text
        )
        if letter_m:
            exhibit_label = f"EXHIBIT {letter_m.group(1)}"
        else:
            sequential += 1
            exhibit_label = f"EXHIBIT {chr(64 + sequential)}"

        # Prefer clean title without redundant "Exhibit X ·" prefix when label carries it
        title = re.sub(r"^Exhibit\s+[A-Z]\d*\s*[·\-—:]\s*", "", label_text).strip() or label_text

        items.append(
            {
                "label": exhibit_label,
                "title": title,
                "caption": caption_m.group(1).strip(),
                "source": re.sub(r"\s+", " ", source_m.group(1)).strip(),
                "image": image,
            }
        )
    return items


def parse_body(body: str, cfg: dict) -> list[dict]:
    text = body.lstrip()
    text = re.sub(r"^# .+\n+", "", text)
    text = re.sub(r"^\*\*Slug:\*\*.+\n+", "", text)
    text = re.sub(r"^\*\*By:\*\*.+\n+", "", text)
    text = re.sub(r"^\*\*Released:\*\*.+\n+", "", text)
    text = re.sub(r"^\*\*Watch on YouTube:\*\*.+\n+", "", text)
    text = re.sub(r"^\*\*Summary:\*\*.+\n+", "", text)
    text = re.sub(r"\n## Verification note[\s\S]*$", "\n", text)
    text = text.replace(
        "Action movies use fictional characters, not real people.",
        "Action movies use invented characters, not real people.",
    )

    exhibits_m = re.search(
        r"\n## Exhibits\n([\s\S]*?)(?=\n## Watch on YouTube|\n## YouTube|$)",
        text,
    )
    exhibits = parse_exhibits(exhibits_m.group(1), cfg["exhibitDir"]) if exhibits_m else []

    prose = re.sub(
        r"\n## Exhibits\n[\s\S]*?(?=\n## Watch on YouTube|$)",
        "\n",
        text,
    )
    prose = re.sub(r"\n## Watch on YouTube\n[\s\S]*$", "\n", prose).strip()

    lines = prose.split("\n")
    blocks: list[dict] = []
    i = 0
    n = len(lines)
    while i < n:
        line = lines[i]
        if not line.strip():
            i += 1
            continue

        if line.startswith("#"):
            level = len(line) - len(line.lstrip("#"))
            heading_text = line[level:].strip()
            if level <= 2:
                blocks.append({"type": "heading", "text": heading_text})
            else:
                blocks.append({"type": "subheading", "text": heading_text})
            i += 1
            continue

        if line.startswith(">"):
            quote_lines: list[str] = []
            while i < n and lines[i].startswith(">"):
                quote_lines.append(re.sub(r"^>\s?", "", lines[i]))
                i += 1
            # skip a single trailing blank after the quote block
            if i < n and not lines[i].strip():
                i += 1
            joined = "\n".join(quote_lines).strip()
            attr_m = re.match(r'^([\s\S]*?)\n—\s*(.+)$', joined)
            if attr_m:
                text = attr_m.group(1).strip().strip('"')
                attribution = attr_m.group(2).strip()
                block: dict = {"type": "pullquote", "text": text}
                # Omit empty attributions so the cite/dash line is not rendered.
                if attribution:
                    block["attribution"] = attribution
                blocks.append(block)
            else:
                blocks.append({"type": "pullquote", "text": joined.strip('"')})
            continue

        if line.startswith("|") and i + 1 < n and lines[i + 1].startswith("|"):
            rows: list[list[str]] = []
            while i < n and lines[i].startswith("|"):
                cells = [c.strip() for c in lines[i].strip("|").split("|")]
                if not all(re.fullmatch(r":?-{3,}:?", c or "-") for c in cells):
                    rows.append(cells)
                i += 1
            if len(rows) >= 2:
                blocks.append({"type": "table", "headers": rows[0], "rows": rows[1:]})
            continue

        para: list[str] = []
        while (
            i < n
            and lines[i].strip()
            and not lines[i].startswith("#")
            and not lines[i].startswith(">")
            and not lines[i].startswith("|")
        ):
            para.append(lines[i])
            i += 1
        if para:
            blocks.append(
                {
                    "type": "paragraph",
                    "text": re.sub(r"\s+", " ", " ".join(para)).strip(),
                }
            )

    if exhibits:
        blocks.append({"type": "exhibits", "items": exhibits})

    return blocks


def build_story(slug: str, cfg: dict) -> dict:
    if cfg["youtubeVideoId"] not in LIVE:
        raise ValueError(f"Primary ID {cfg['youtubeVideoId']} not in LIVE list")
    for short in cfg["shorts"]:
        if short["youtubeId"] not in LIVE:
            raise ValueError(f"Short {short['youtubeId']} not in LIVE list")

    raw = (ROOT / "stories-source" / f"{slug}.md").read_text(encoding="utf-8")
    meta, body = parse_frontmatter(raw)
    blocks = parse_body(body, cfg)
    blocks.append({"type": "heading", "text": "Watch the full cut"})
    blocks.append(
        {
            "type": "youtubeEpisode",
            "youtubeId": cfg["youtubeVideoId"],
            "title": meta["title"],
        }
    )
    if cfg["shorts"]:
        blocks.append({"type": "heading", "text": "Verified Short from the case"})
        blocks.append({"type": "youtubeShorts", "items": cfg["shorts"]})

    return {
        "slug": slug,
        "title": meta["title"],
        "subtitle": meta["deck"],
        "episodeNumber": cfg["episodeNumber"],
        "publishedAt": cfg["publishedAt"],
        "readTimeMinutes": cfg["readTimeMinutes"],
        "author": "Brandon Pruitt",
        "category": cfg["category"],
        "tags": cfg["tags"],
        "heroImage": cfg["heroImage"],
        "heroAlt": cfg["heroAlt"],
        "seoTitle": meta.get("seo_headline") or f"{meta['title']} | Yaad Court",
        "seoDescription": meta["deck"],
        "youtubeVideoId": cfg["youtubeVideoId"],
        "shorts": cfg["shorts"],
        "blocks": blocks,
    }


HEADER = '''export interface StoryShort {
  id: string
  title: string
  youtubeId: string
  duration?: string
}

export interface StoryExhibit {
  label: string
  title: string
  caption: string
  source: string
  image: string
}

export type StoryBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'pullquote'; text: string; attribution?: string }
  | { type: 'caseBrief'; title: string; points: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'exhibits'; items: StoryExhibit[] }
  | { type: 'youtubeEpisode'; youtubeId: string; title: string }
  | { type: 'youtubeShorts'; items: StoryShort[] }

export interface Story {
  slug: string
  title: string
  subtitle: string
  episodeNumber: number
  publishedAt: string
  readTimeMinutes: number
  /** Named author; omit or blank to fall back to Editorial. */
  author?: string
  category: string
  tags: string[]
  heroImage: string
  heroAlt: string
  seoTitle: string
  seoDescription: string
  youtubeVideoId: string
  shorts: StoryShort[]
  blocks: StoryBlock[]
}

export const SITE_ORIGIN = 'https://yaadcourt.com' as const

'''

FOOTER = '''
/** Display byline name; blank/missing author falls back to Editorial. */
export function getStoryAuthor(story: Pick<Story, 'author'>): string {
  return story.author?.trim() || 'Editorial'
}

/** Article JSON-LD author: Person when named, Organization when Editorial fallback. */
export function storyAuthorJsonLd(story: Pick<Story, 'author'>): {
  '@type': 'Person' | 'Organization'
  name: string
} {
  const name = story.author?.trim()
  if (name) {
    return { '@type': 'Person', name }
  }
  return { '@type': 'Organization', name: 'Yaad Court Editorial' }
}

export function getPublishedStories(): Story[] {
  return [...STORIES].sort((a, b) => {
    if (a.publishedAt === b.publishedAt) return b.episodeNumber - a.episodeNumber
    return a.publishedAt < b.publishedAt ? 1 : -1
  })
}

export function getStoryBySlug(slug: string): Story | undefined {
  return STORIES.find((story) => story.slug === slug)
}

export function getStoryByEpisodeNumber(episodeNumber: number): Story | undefined {
  if (episodeNumber <= 0) return undefined
  return STORIES.find((story) => story.episodeNumber === episodeNumber)
}

export function getStoryByYoutubeId(youtubeId: string): Story | undefined {
  return STORIES.find((story) => story.youtubeVideoId === youtubeId)
}

export function storyPath(slug: string): string {
  return `/stories/${slug}`
}

export function youtubeEmbedUrlQuiet(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`
}

export function youtubeShortEmbedUrl(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`
}
'''


def main() -> None:
    stories = [build_story(slug, cfg) for slug, cfg in META.items()]
    # Sanity: no private Shorts IDs
    private = {
        "feVhpdCBv94",
        "U9Fdm-lc_bU",
        "wnM42LXze3Y",
        "N76_Jz5LH3U",
        "xv3C4y0t9M4",
    }
    blob = json.dumps(stories)
    for pid in private:
        if pid in blob:
            raise SystemExit(f"Private/scheduled YouTube ID leaked: {pid}")
    for pattern in (r"\bLIVE\b", r"\bweekly\b", r"\bseasons?\b", r"\bfictional\b"):
        if re.search(pattern, blob, re.I if "weekly" in pattern or "season" in pattern else 0):
            # case-sensitive for LIVE and fictional
            flags = 0 if pattern in (r"\bLIVE\b", r"\bfictional\b") else re.I
            if re.search(pattern, blob, flags):
                raise SystemExit(f"Forbidden wording matched: {pattern}")

    out = (
        HEADER
        + f"export const STORIES: Story[] = {emit(stories)}\n"
        + FOOTER
    )
    (ROOT / "src/data/stories.ts").write_text(out, encoding="utf-8")
    for story in stories:
        exhibits = next((b for b in story["blocks"] if b["type"] == "exhibits"), None)
        count = len(exhibits["items"]) if exhibits else 0
        print(f"{story['slug']}: {count} exhibits, yt={story['youtubeVideoId']}")


if __name__ == "__main__":
    main()
