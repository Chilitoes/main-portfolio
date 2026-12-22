# Private preview on the tailnet: the mockups folder as before, and /kerbside/ = the draft of the bus app with live data.
# The bus data is read only (GET, no sign-in details passed on); nothing here can write to the real app.
import http.server, os, sys, urllib.request, urllib.error, mimetypes, posixpath, urllib.parse
ROOT, APP, API = sys.argv[1], sys.argv[2], "http://127.0.0.1:8000"
mimetypes.add_type("model/gltf-binary", ".glb"); mimetypes.add_type("image/webp", ".webp"); mimetypes.add_type("application/manifest+json", ".webmanifest")
class H(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def __init__(s, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(s, *a): pass
    def send(s, code, body, ct, extra=()):
        s.send_response(code); s.send_header("Content-Type", ct); s.send_header("Content-Length", str(len(body))); s.send_header("Cache-Control", "no-store"); s.send_header("X-Robots-Tag", "noindex")
        for k, v in extra: s.send_header(k, v)
        s.end_headers()
        if s.command != "HEAD": s.wfile.write(body)
    def do_GET(s):
        p = urllib.parse.urlsplit(s.path)
        if p.path.startswith("/api/"):
            try:
                with urllib.request.urlopen(urllib.request.Request(API + s.path, headers={"Accept": "application/json"}), timeout=25) as r: return s.send(r.status, r.read(), r.headers.get("Content-Type", "application/json"))
            except urllib.error.HTTPError as e: return s.send(e.code, e.read(), "application/json")
            except Exception: return s.send(502, b"{}", "application/json")
        if p.path == "/kerbside": return s.send(301, b"", "text/plain", [("Location", "/kerbside/")])
        if p.path.startswith("/kerbside/"):
            rel = posixpath.normpath(urllib.parse.unquote(p.path[10:]) or ".").lstrip("/"); f = os.path.realpath(os.path.join(APP, "index.html" if rel == "." else rel))
            if not f.startswith(os.path.realpath(APP) + os.sep) or not os.path.isfile(f) or f.endswith("/sw.js"): return s.send(404, b"not found", "text/plain")
            b = open(f, "rb").read()
            if f.endswith("/app.js"): b = b.replace(b'"https://alston-b550mh.tail8c7cb3.ts.net"', b"location.origin", 1)
            return s.send(200, b, mimetypes.guess_type(f)[0] or "application/octet-stream")
        return super().do_GET()
    do_HEAD = do_GET
    def do_POST(s): s.close_connection = True; s.send(403, b'{"detail":"Preview: read only"}', "application/json")
    do_DELETE = do_PUT = do_PATCH = do_POST
http.server.ThreadingHTTPServer(("127.0.0.1", int(sys.argv[3])), H).serve_forever()
