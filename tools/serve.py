#!/usr/bin/env python3
"""Serveur local pour tester : python3 tools/serve.py  →  http://localhost:8080
(les service workers n'exigent que localhost ou https)."""
import http.server, functools, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.webmanifest': 'application/manifest+json', '.js': 'text/javascript'}
    def end_headers(self): self.send_header('Cache-Control', 'no-cache'); super().end_headers()
print('http://localhost:8080')
http.server.ThreadingHTTPServer(('', 8080), functools.partial(H, directory=str(root))).serve_forever()
