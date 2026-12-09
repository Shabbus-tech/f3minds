"""Generate the site's visuals with the Higgsfield API.

Setup:
    pip install higgsfield-client requests
    export HF_KEY="your-key-id:your-key-secret"   # from https://cloud.higgsfield.ai

Run from the repo root:
    python scripts/generate_assets.py            # generate all missing images
    python scripts/generate_assets.py --force    # regenerate everything
    python scripts/generate_assets.py hero work-2  # only these
"""
import json
import os
import sys
from pathlib import Path

import requests
import higgsfield_client

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "generated"


def main() -> None:
    if not (os.getenv("HF_KEY") or (os.getenv("HF_API_KEY") and os.getenv("HF_API_SECRET"))):
        sys.exit("Set HF_KEY=key-id:key-secret (or HF_API_KEY and HF_API_SECRET) first.")

    args = sys.argv[1:]
    force = "--force" in args
    only = {a for a in args if not a.startswith("--")}

    config = json.loads((ROOT / "scripts" / "prompts.json").read_text())
    OUT.mkdir(parents=True, exist_ok=True)

    for item in config["images"]:
        name = item["name"]
        if only and name not in only:
            continue
        target = OUT / f"{name}.jpg"
        if target.exists() and not force:
            print(f"skip {name} (exists)")
            continue
        print(f"generating {name} ...")
        result = higgsfield_client.subscribe(
            config["model"],
            arguments={
                "prompt": item["prompt"],
                "resolution": item.get("resolution", "2K"),
                "aspect_ratio": item.get("aspect_ratio", "16:9"),
            },
        )
        url = result["images"][0]["url"]
        target.write_bytes(requests.get(url, timeout=120).content)
        print(f"  saved {target.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
