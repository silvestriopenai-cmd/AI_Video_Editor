from __future__ import annotations

import json
from pathlib import Path
from typing import Any, Dict

CMD_FILES = [
    Path(r"c:\Users\amore\Desktop\VideoEditor\AI_Video_Editor\projects\gorent_natale_2026\blockouts\live_command.json"),
    Path(r"c:\Users\amore\Desktop\VideoEditor\AI_Video_Editor\projects\gorent_monopoli_v2\blockouts\live_command.json"),
]


def push_live_command(payload: Dict[str, Any]) -> Path:
    text = json.dumps(payload, indent=2)
    for p in CMD_FILES:
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text, encoding="utf-8")
    return CMD_FILES[0]
