import os
import re

# Configuration
ROOT_DIR = r"C:\Users\SHARVIL MORE\Downloads\developerbee-seo-growth-kit\developerbee-seo-growth-kit"
GTM_ID = "GTM-NP7G2WF2"
GA4_ID = "G-9V3RD6G987"

GTM_HEAD_SCRIPT = f"""<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){{w[l]=w[l]||[];w[l].push({{'gtm.start':
new Date().getTime(),event:'gtm.js'}});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
}})(window,document,'script','dataLayer','{GTM_ID}');</script>
<!-- End Google Tag Manager -->"""

GTM_BODY_NOSCRIPT = f"""<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id={GTM_ID}"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->"""

GA4_HEAD_SCRIPT = f"""<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id={GA4_ID}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  gtag('js', new Date());

  gtag('config', '{GA4_ID}');
</script>"""

def install_tags(file_path):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()

        modified = False

        # --- GTM Installation ---
        if GTM_ID not in content:
            # Insert into <head>
            head_pattern = re.compile(r'(<head[^>]*>)', re.IGNORECASE)
            if head_pattern.search(content):
                content = head_pattern.sub(r'\1\n' + GTM_HEAD_SCRIPT, content, count=1)
                modified = True
            else:
                print(f"Warning: No <head> tag found in {file_path}")

            # Insert after <body>
            body_pattern = re.compile(r'(<body[^>]*>)', re.IGNORECASE)
            if body_pattern.search(content):
                content = body_pattern.sub(r'\1\n' + GTM_BODY_NOSCRIPT, content, count=1)
                modified = True
            else:
                print(f"Warning: No <body> tag found in {file_path}")

        # --- GA4 Installation ---
        if GA4_ID not in content:
            # Insert into <head> (Prepend to head, or append? Prepending to match GTM logic logic)
            # Find <head> again (or reusing pattern)
            head_pattern = re.compile(r'(<head[^>]*>)', re.IGNORECASE)
            if head_pattern.search(content):
                 # Insert GA4 just after <head> tag
                content = head_pattern.sub(r'\1\n' + GA4_HEAD_SCRIPT, content, count=1)
                modified = True
            else:
                # Warning already printed if head missing above, but good to be safe if logic changes
                pass 

        if modified:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Updated: {file_path}")
        else:
            print(f"Skipping (all tags present): {file_path}")

    except Exception as e:
        print(f"Error processing {file_path}: {e}")

def main():
    for root, dirs, files in os.walk(ROOT_DIR):
        for file in files:
            if file.lower().endswith(".html"):
                file_path = os.path.join(root, file)
                install_tags(file_path)

if __name__ == "__main__":
    main()
