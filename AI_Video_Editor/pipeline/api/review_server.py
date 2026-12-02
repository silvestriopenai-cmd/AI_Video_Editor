from __future__ import annotations

import json
import mimetypes
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

from ..blender.blockout_bridge import run_blender_blockout
from ..core.project_store import AI_EDITOR_ROOT, PROJECTS_ROOT, load_project

UI_HTML = Path(__file__).resolve().parents[1] / "ui" / "director_review.html"


class DirectorReviewHandler(BaseHTTPRequestHandler):
    def _send_json(self, code: int, payload: dict) -> None:
        body = json.dumps(payload, indent=2).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/" or parsed.path == "/index.html":
            html = UI_HTML.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(html)))
            self.end_headers()
            self.wfile.write(html)
            return

        if parsed.path.startswith("/api/project/"):
            pid = parsed.path.split("/api/project/")[1].strip("/")
            try:
                proj = load_project(pid)
                self._send_json(200, proj.model_dump())
            except Exception as exc:
                self._send_json(404, {"error": str(exc)})
            return

        if parsed.path.startswith("/files/"):
            rel = parsed.path.split("/files/")[1].lstrip("/")
            target = (PROJECTS_ROOT / rel).resolve()
            if not str(target).startswith(str(PROJECTS_ROOT.resolve())) or not target.exists():
                self.send_error(404)
                return
            mime, _ = mimetypes.guess_type(str(target))
            data = target.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", mime or "application/octet-stream")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        self.send_error(404)

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/patch-blockout":
            length = int(self.headers.get("Content-Length", "0"))
            body = json.loads(self.rfile.read(length).decode("utf-8"))
            pid = body["projectId"]
            shot_id = body["shotId"]
            start_frame = int(body["startFrame"])
            end_frame = int(body["endFrame"])
            lens_mm = float(body.get("lensMm", 24))

            proj = load_project(pid)
            overrides = {
                shot_id: {
                    "end_lens": lens_mm,
                }
            }
            out_mp4 = run_blender_blockout(
                proj,
                render_start=start_frame,
                render_end=end_frame,
                camera_overrides=overrides,
                export_grayscale=False,
            )
            self._send_json(200, {"ok": True, "blockout": str(out_mp4)})
            return

        self.send_error(404)


def run_server(port: int = 3120) -> None:
    srv = ThreadingHTTPServer(("127.0.0.1", port), DirectorReviewHandler)
    print(f"Director Review UI running on http://localhost:{port}")
    srv.serve_forever()


if __name__ == "__main__":
    run_server()
