import os
import re

# Configuration
target_dir = r"c:\Users\SHARVIL MORE\Downloads\developerbee-seo-growth-kit\developerbee-seo-growth-kit"
social_links_old_pattern = re.compile(r'<div class="footer-social">.*?</div>', re.DOTALL)
social_links_new_content = """<div class="footer-social social-links">
    <a href="https://www.facebook.com/developerbee" target="_blank" rel="noopener noreferrer" aria-label="Visit our Facebook page" title="Facebook">
        <span class="fab fa-facebook-f"></span> Facebook
    </a>
    <a href="https://twitter.com/developerbee" target="_blank" rel="noopener noreferrer" aria-label="Visit our Twitter profile" title="Twitter">
        <span class="fab fa-twitter"></span> Twitter
    </a>
    <a href="https://www.linkedin.com/company/developerbee" target="_blank" rel="noopener noreferrer" aria-label="Visit our LinkedIn page" title="LinkedIn">
        <span class="fab fa-linkedin-in"></span> LinkedIn
    </a>
    <a href="https://www.instagram.com/developerbee.digital/" target="_blank" rel="noopener noreferrer" aria-label="Visit our Instagram profile" title="Instagram">
        <span class="fab fa-instagram"></span> Instagram
    </a>
</div>"""

email_old_pattern = re.compile(r'<a href="mailto:developerbee\.off@gmail\.com">\s*info@developerbee\.com\s*</a>', re.IGNORECASE | re.DOTALL)
email_new_content = '<a href="mailto:info@developerbee.digital" class="contact-email">info@developerbee.digital</a>'

# Walk through all files
count_social = 0
count_email = 0

for root, dirs, files in os.walk(target_dir):
    for file in files:
        if file.endswith(".html"):
            path = os.path.join(root, file)
            try:
                with open(path, "r", encoding="utf-8") as f:
                    content = f.read()
                
                new_content = content
                
                # Replace Social Links
                if social_links_old_pattern.search(new_content):
                    new_content = social_links_old_pattern.sub(social_links_new_content, new_content)
                    count_social += 1
                
                # Replace Email
                # Also handle variations if possible, but strict first
                if email_old_pattern.search(new_content):
                    new_content = email_old_pattern.sub(email_new_content, new_content)
                    count_email += 1
                # Provide a fallback for just the mailto part if the text is different
                else:
                     new_content = new_content.replace('mailto:developerbee.off@gmail.com', 'mailto:info@developerbee.digital')
                
                if new_content != content:
                    with open(path, "w", encoding="utf-8") as f:
                        f.write(new_content)
                    print(f"Updated: {file}")
            except Exception as e:
                print(f"Error processing {file}: {e}")

print(f"Total Social Blocks Updated: {count_social}")
print(f"Total Email Blocks Updated: {count_email}")
