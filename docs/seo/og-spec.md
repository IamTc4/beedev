# Open Graph & Twitter Card Image Specification (`/static/bee3d/og-bee.png`)

**Output path:** `/static/bee3d/og-bee.png` (canonical URL: `https://developerbee.online/static/bee3d/og-bee.png`)
**Owner to produce:** `3d-artist` / `designer`
**Referenced in:** `docs/seo/head.html` (`og:image`, `twitter:image`)

---

## 1. Technical Requirements

| Property | Specification |
|---|---|
| **Dimensions** | `1200 × 630 px` (1.91:1 aspect ratio) |
| **Safe zone** | `1080 × 540 px` centered (`60 px` horizontal, `45 px` vertical margin) — ensures no clipping on LinkedIn, X/Twitter, WhatsApp, Slack, or Discord previews |
| **Format** | PNG (`.png`) optimized with lossless compression |
| **Target file size** | Under `200 KB` (max `300 KB` for fast WhatsApp / Slack unfurl) |
| **Color space** | sRGB |

---

## 2. Brand Tokens (from `.agents/agents/_shared.md`)

- **Background base:** Ink `#101828`
- **Primary text:** Paper `#F8F7F3`
- **Accent / CTA pill:** Honey `#FFB400` with Ink `#101828` text (high contrast, WCAG AAA)
- **Ambient glow / hex accents:** Teal `#0F6B68` and Lilac `#C9C2F5` (subtle, behind mascot only)
- **Soft highlight:** Pollen `#FFE39A`
- **Forbidden colors:** No oranges (`#F2741F`, `#C2410C`), no cyan (`#5FF7FF`).

---

## 3. Typography & Layout Composition

- **Fonts:** `Plus Jakarta Sans` (Bold/ExtraBold) for headline; `Inter` (Medium/SemiBold) for subline and badge.
- **Left column (~62% width, inside safe zone):**
  1. **Brand lockup (top-left):** DeveloperBee mark + `DeveloperBee` in Paper `#F8F7F3` (`24 px`, Plus Jakarta Sans Bold).
  2. **Headline (middle-left):** `Test your AI before attackers do.` (`54–60 px`, Plus Jakarta Sans ExtraBold, Paper `#F8F7F3`, tight line-height `1.08`).
  3. **Support line:** `AI Security Consulting & LLM Audits · Founder-led, Mumbai` (`24 px`, Inter Medium, `#E2E8F0` / muted Paper).
  4. **Bottom pill:** Honey `#FFB400` rounded pill with Ink `#101828` text: `Free 30-Min AI Security Review · developerbee.online` (`20 px`, Inter SemiBold).
- **Right column (~38% width):**
  - High-resolution render of the 3D teal DeveloperBee mascot (`static/bee3d/`), angled slightly toward the headline.
  - Subtle geometric hexagon grid lines in Teal `#0F6B68` (15–20% opacity) + soft Lilac `#C9C2F5` rim light.
- **Truth rules:** Do NOT add star ratings, "5.0 ★", "18 reviews", "12+ systems live", "SOC 2", or unverified latency numbers to the image.

---

## 4. Accessibility & Preview Checklist

- [ ] Contrast ratio ≥ 7:1 for headline on Ink `#101828` background.
- [ ] Contrast ratio ≥ 7:1 for Ink `#101828` text on Honey `#FFB400` pill.
- [ ] Legible at thumbnail scale (`300 × 157 px`, WhatsApp / Slack mobile preview).
- [ ] Zero text clipped at `1.91:1` (Facebook/LinkedIn/X) and `16:9` crop.
