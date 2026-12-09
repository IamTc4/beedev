import os
import re
from urllib.parse import unquote

root_dir = r"c:\Users\SHARVIL MORE\Downloads\developerbee-seo-growth-kit\developerbee-seo-growth-kit"
index_file = os.path.join(root_dir, "index.html")

with open(index_file, "r", encoding="utf-8") as f:
    content = f.read()

# Find all hrefs
links = re.findall(r'href=["\']([^"\']+)["\']', content)

print(f"Found {len(links)} links. Checking internal links...")

broken_links = []

for link in links:
    # Ignore external, hash, mailto, tel
    if link.startswith(("http", "https", "#", "mailto:", "tel:", "//")):
        continue
    
    # Clean anchor
    path = link.split("#")[0]
    if not path:
        continue
        
    # Resolve absolute path relative to root
    if path.startswith("/"):
        full_path = os.path.join(root_dir, path.lstrip("/"))
    else:
        full_path = os.path.join(root_dir, path)
    
    # unquote for spaces
    full_path = unquote(full_path)
    
    if not os.path.exists(full_path):
        broken_links.append(link)
        print(f"BROKEN: {link} -> {full_path}")
    else:
        # print(f"OK: {link}")
        pass

if not broken_links:
    print("No broken internal links found in index.html!")
else:
    print(f"Found {len(broken_links)} broken links.")
