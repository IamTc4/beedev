import os
import re
import json

target_dir = r"c:\Users\SHARVIL MORE\Downloads\developerbee-seo-growth-kit\developerbee-seo-growth-kit\services"

# Template for the provider part of the schema (Mumbai focused)
provider_update = {
    "@type": "LocalBusiness",
    "name": "DeveloperBee",
    "image": "https://www.developerbee.digital/static/Design.jpeg",
    "telephone": "+91-702-197-5373", 
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "Dynasty Business Park, Andheri East",
        "addressLocality": "Mumbai",
        "addressRegion": "MH",
        "postalCode": "400059",
        "addressCountry": "IN"
    }
}

# Regex to find the Service schema script block
# We look for <script type="application/ld+json">... "serviceType"... </script>
schema_pattern = re.compile(r'<script type="application/ld\+json">\s*({[^<]+?"@type":\s*"Service"[^<]+?})\s*</script>', re.DOTALL)

count = 0

for root, dirs, files in os.walk(target_dir):
    for file in files:
        if file.endswith(".html"):
            path = os.path.join(root, file)
            try:
                with open(path, "r", encoding="utf-8") as f:
                    content = f.read()
                
                match = schema_pattern.search(content)
                if match:
                    json_str = match.group(1)
                    try:
                        data = json.loads(json_str)
                        
                        # Update Provider
                        data["provider"] = provider_update
                        
                        # Update Area Served
                        data["areaServed"] = [
                            {
                                "@type": "City",
                                "name": "Mumbai"
                            },
                             "Navi Mumbai", "Thane", "Pune", "Global"
                        ]

                        # Re-serialize
                        new_json = json.dumps(data, indent=2)
                        new_block = f'<script type="application/ld+json">\n{new_json}\n  </script>'
                        
                        new_content = content.replace(match.group(0), new_block)
                        
                        if new_content != content:
                            with open(path, "w", encoding="utf-8") as f:
                                f.write(new_content)
                            print(f"Updated Schema in: {file}")
                            count += 1
                            
                    except json.JSONDecodeError:
                        print(f"Skipping {file}: Invalid JSON in schema block")
                else:
                    print(f"No Service Schema found in {file}")

            except Exception as e:
                print(f"Error processing {file}: {e}")

print(f"Total Service Schemas Updated: {count}")
