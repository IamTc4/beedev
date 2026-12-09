import os

root_dir = r"c:\ad"
exclude_dirs = {".git", ".github", "node_modules", "metro card", ".gemini"}

def get_prefixes(file_path, root):
    rel_dir = os.path.relpath(os.path.dirname(file_path), root)
    if rel_dir == ".":
        base_path = ""
        contact_path = "contact.html"
    else:
        # Convert backslashes to forward slashes
        parts_count = len(rel_dir.split(os.sep))
        base_path = "../" * parts_count
        contact_path = base_path + "contact.html"
    return base_path, contact_path

def inject_beebot(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
            
        modified = False
        new_content = content
        
        # Determine prefix paths
        base_path, contact_path = get_prefixes(file_path, root_dir)
        
        # Check if beebot.css needs to be injected in <head>
        if "beebot.css" not in new_content:
            css_tag = f'  <link href="{base_path}static/beebot.css" rel="stylesheet" />\n'
            # Look for </head>
            if "</head>" in new_content:
                new_content = new_content.replace("</head>", f"{css_tag}</head>", 1)
                modified = True
            elif "</HEAD>" in new_content:
                new_content = new_content.replace("</HEAD>", f"{css_tag}</HEAD>", 1)
                modified = True
        
        # Check if beebot.js needs to be injected before </body>
        if "beebot.js" not in new_content:
            js_tags = (
                f"  <script>window.__beebotBase='{base_path}';window.__beebotContactPath='{contact_path}';</script>\n"
                f'  <script defer src="{base_path}static/beebot.js"></script>\n'
            )
            # Look for </body>
            if "</body>" in new_content:
                new_content = new_content.replace("</body>", f"{js_tags}</body>", 1)
                modified = True
            elif "</BODY>" in new_content:
                new_content = new_content.replace("</BODY>", f"{js_tags}</BODY>", 1)
                modified = True
                
        if modified:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Updated bot tags in: {os.path.relpath(file_path, root_dir)}")
        else:
            print(f"Skipped (already configured): {os.path.relpath(file_path, root_dir)}")
            
    except Exception as e:
        print(f"Error processing {file_path}: {e}")

if __name__ == "__main__":
    print("Starting bot injection script...")
    html_files_processed = 0
    for subdir, dirs, files in os.walk(root_dir):
        # Exclude directories in-place
        dirs[:] = [d for d in dirs if d not in exclude_dirs]
        for file in files:
            if file.endswith(".html"):
                full_path = os.path.join(subdir, file)
                inject_beebot(full_path)
                html_files_processed += 1
    print(f"Finished. Total HTML files processed: {html_files_processed}")
