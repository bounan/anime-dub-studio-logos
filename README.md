# Russian anime dub studio logos

A collection of 100 × 100 PNG logos and profile avatars for Russian-language anime dubbing studios, voice actors, and subtitle teams. The collection includes subtitle variants and logos for joint credits.

| Dub studio | Subtitle variant | Joint credit |
| --- | --- | --- |
| ![AniJoy](100x100/AniJoy.png) | ![AniJoy with subtitle watermark](100x100/AniJoy-s.png) | ![AniStar and DEEP](100x100/AniStar%20%26%20DEEP.png) |
| AniJoy | AniJoy subtitles | AniStar & DEEP |

## Use the collection

- Browse [the PNG files](100x100/) or use [`list.json`](list.json) to look up a logo by credited name.
- PNGs are stored with Git LFS. After cloning, run `git lfs pull` if your checkout contains LFS pointer files.
- Read the index as **UTF-8 without a BOM**, with LF line endings. Use `filepath` relative to the repository root and preserve spaces, punctuation, and non-Latin characters.

```python
import json
from pathlib import Path

repo = Path(".")
logos = json.loads((repo / "list.json").read_text(encoding="utf-8"))
logo = next(entry for entry in logos if entry["name"] == "AniJoy")
print(repo / logo["filepath"])
```

## Index format

| Field | Meaning |
| --- | --- |
| `name` | Display name used in the collection |
| `filename` | Exact PNG filename |
| `filepath` | Repository-relative path to the PNG |
| `has_subtitle_watermark` | Boolean indicating whether the image carries the subtitle watermark |
| `telegram_emoji_id` | Telegram custom emoji ID as a string. An empty string means the asset has no recorded ID. |

## Add or update a logo

1. Check the index for an existing entry, alias, or subtitle variant. Use a verified logo or profile avatar and include its source URL in the change description.
2. Save a 100 × 100 PNG under `100x100/`. Keep important details inside the circular crop and check that the image is recognizable at small sizes.
3. For a subtitle variant, use the existing [subtitle watermark](100x100/%21Subs.png) and set `has_subtitle_watermark` to `true`. Where a base entry and its subtitle variant both exist, the variant usually uses a `-s` suffix and appears first.
4. Add exactly one index entry per new file. Follow the surrounding order, preserve UTF-8 and LF, and retain existing Telegram IDs. Leave the ID blank for an asset with no recorded ID.

## License

The project files and documentation are available under the [MIT License](LICENSE.md). Third-party logos and trademarks belong to their respective owners and are excluded from the MIT grant.
