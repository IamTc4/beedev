import http.server
import os
import urllib.parse

PORT = 8080
ROOT = os.getcwd()

class CleanURLHandler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        parsed = urllib.parse.urlparse(path).path
        parsed = urllib.parse.unquote(parsed)
        rel = parsed.lstrip('/')

        if rel == '' or rel.endswith('/'):
            candidate = os.path.join(ROOT, rel, 'index.html')
            if os.path.isfile(candidate):
                return candidate

        direct = os.path.join(ROOT, rel)
        if os.path.isfile(direct):
            return direct

        if not os.path.splitext(rel)[1]:
            html_candidate = os.path.join(ROOT, rel + '.html')
            if os.path.isfile(html_candidate):
                return html_candidate

        return super().translate_path(path)

if __name__ == '__main__':
    with http.server.ThreadingHTTPServer(('127.0.0.1', PORT), CleanURLHandler) as httpd:
        print(f"Serving DeveloperBee with clean URLs at http://localhost:{PORT}")
        httpd.serve_forever()
