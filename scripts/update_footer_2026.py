import os

root_dir = r"c:\Users\SHARVIL MORE\Downloads\developerbee-seo-growth-kit\developerbee-seo-growth-kit"

def update_footer(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        new_content = content
        
        # Update Year
        if "2025 DeveloperBee" in new_content:
            new_content = new_content.replace("2025 DeveloperBee", "2026 DeveloperBee")
        
        # Update Twitter
        if 'href="https://twitter.com/developerbee"' in new_content:
            new_content = new_content.replace('href="https://twitter.com/developerbee"', 'href="https://twitter.com/developerbeex"')
        
        # Replace duplicate GTM ID if found (cleanup from plan)
        # Replacing the potentially conflicting ID with the correct one if both exist or just ensuring standard
        # Based on index.html view, there was 'GTM-NP7G2WF2' and 'G-9V3RD6G987'. 
        # User didn't explicitly ask to remove one, but 'GTM-' is usually Tag Manager and 'G-' is Analytics.
        # I'll stick to the requested Footer updates primarily to avoid breaking tracking without explicit instruction.

        if new_content != content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Updated: {file_path}")
        else:
            print(f"No changes needed: {file_path}")
            
    except Exception as e:
        print(f"Error reading {file_path}: {e}")

for subdir, dirs, files in os.walk(root_dir):
    for file in files:
        if file.endswith(".html"):
            update_footer(os.path.join(subdir, file))
