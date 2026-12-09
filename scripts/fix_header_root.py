import os

root_dir = r"c:\Users\SHARVIL MORE\Downloads\developerbee-seo-growth-kit\developerbee-seo-growth-kit"
files_to_fix = ["index.html", "portfolio.html", "about.html", "contact.html", "pricing.html", "blog.html"]

replacements = {
    'href="software/web-app-development.html"': 'href="services/software/web-app-development.html"',
    'href="growth/digital-marketing.html"': 'href="services/growth/digital-marketing.html"',
    'href="security/cybersecurity.html"': 'href="services/security/cybersecurity.html"',
    'href="automation/ai-automation.html"': 'href="services/automation/ai-automation.html"',
    'href="software/ecommerce-solutions.html"': 'href="services/software/ecommerce-solutions.html"',
    'href="growth/business-consulting.html"': 'href="services/growth/business-consulting.html"',
    'href="automation/data-analytics.html"': 'href="services/automation/data-analytics.html"'
}

for filename in files_to_fix:
    path = os.path.join(root_dir, filename)
    if os.path.exists(path):
        try:
            with open(path, "r", encoding="utf-8") as f:
                content = f.read()
            
            new_content = content
            count = 0
            for old, new in replacements.items():
                if old in new_content:
                    new_content = new_content.replace(old, new)
                    count += 1
            
            if count > 0:
                with open(path, "w", encoding="utf-8") as f:
                    f.write(new_content)
                print(f"Fixed {count} links in {filename}")
            else:
                print(f"No broken header links found in {filename} (or already fixed)")
                
        except Exception as e:
            print(f"Error fixing {filename}: {e}")
    else:
        print(f"File not found: {filename}")
