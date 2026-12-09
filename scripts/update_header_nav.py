import os
from bs4 import BeautifulSoup

# Define root directory
ROOT_DIR = r"c:\Users\SHARVIL MORE\Downloads\developerbee-seo-growth-kit\developerbee-seo-growth-kit"

# New links to add
NEW_LINKS = [
    {
        "text": "CRM Solutions",
        "rel_path": "services/software/crm-solutions.html"
    },
    {
        "text": "Social Media Mgmt",
        "rel_path": "services/growth/social-media-management.html"
    }
]

def get_relative_path(current_file_path, target_rel_path):
    """Calculates the correct relative path from current file to target."""
    # Get directory of current file relative to ROOT
    rel_dir = os.path.relpath(os.path.dirname(current_file_path), ROOT_DIR)
    
    if rel_dir == ".":
        # Root file
        return target_rel_path
    else:
        # Nested file
        # Depth is number of components in rel_dir
        depth = len(rel_dir.split(os.sep))
        prefix = "../" * depth
        return prefix + target_rel_path

def process_file(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()

        soup = BeautifulSoup(content, 'html.parser')
        
        # Find the services dropdown container
        # Structure: <div class="services-dropdown"> ... links ... </div>
        dropdown = soup.find('div', class_='services-dropdown')
        if not dropdown:
            print(f"Skipping {os.path.basename(file_path)}: No services-dropdown found")
            return

        changed = False

        for link_info in NEW_LINKS:
            link_text = link_info["text"]
            
            # Check if link already exists
            existing = dropdown.find('a', string=lambda t: t and link_text in t)
            if not existing:
                # Calculate correct href
                href = get_relative_path(file_path, link_info["rel_path"])
                
                # Create new anchor tag
                new_tag = soup.new_tag('a', href=href)
                new_tag.string = link_text
                
                # Append to dropdown
                dropdown.append(new_tag)
                # Add a newline for formatting if feasible (soup formatting can be tricky)
                dropdown.append("\n") 
                
                changed = True
        
        if changed:
            # Write back
            # Use soup.prettify() or just str(soup)? 
            # prettify() can mess up existing formatting significantly. 
            # Better to insert into string via regex or string manipulation if we want to preserve exact formatting,
            # but BeautifulSoup is safer for structure. 
            # Given the task is just adding links, let's try to be minimally invasive.
            # Actually, let's stick to string replacement to preserve original file integrity (indentation etc) better than BS4 default
            
            # Re-read content fresh
             # (Wait - we can't easily string-inject into a generic div without parsing)
            
            # Let's use BS4 but be careful. 
            # Actually, standard BS4 output is usually acceptable for HTML.
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(str(soup))
            print(f"Updated: {os.path.basename(file_path)}")
            
    except Exception as e:
        print(f"Error processing {file_path}: {e}")

# Main loop
count = 0
for root, dirs, files in os.walk(ROOT_DIR):
    for file in files:
        if file.endswith(".html"):
            process_file(os.path.join(root, file))
            count += 1

print(f"Processed {count} files.")
