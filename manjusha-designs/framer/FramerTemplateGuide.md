# MANJUSHA DESIGNS — Framer Template Setup & Import Guide

This guide gives you the exact step-by-step instructions to recreate **MANJUSHA DESIGNS** in your **Framer account** as a reusable, editable template with full interactive components.

---

## ⚡ Method 1: Instant 1-Click Import (HTML to Framer)

Framer offers an official **HTML to Framer** tool that lets you copy any live website section directly onto your Framer canvas with 100% precision:

1. **Open the local portfolio** in your browser (`index.html`).
2. **Install the Free Chrome Extension**: [HTML to Framer on Chrome Web Store](https://chromewebstore.google.com/detail/html-to-framer/fgphjjlhjjepohbklfgfcljcfdfhmnpk) or open **Framer Desktop App**.
3. Click the **HTML to Framer extension icon** on the page.
4. Hover over any section (Hero, Navigation, SuppliX poster, Before/After slider, Painting wall, DIY cards, Process roadmap, Contact) and click **"Copy to Framer"**.
5. Open your new Framer project canvas and press **`Ctrl + V` (or `Cmd + V`)**.
6. The entire section, including Auto-Layout, font styles, stickers, and colors, will paste directly onto your canvas!

---

## 🧩 Method 2: Adding Interactive Framer Code Components

We have created 4 custom Framer Code Components ready to copy-paste into your Framer project:

### 1. `CustomCursor.tsx` (Dynamic Contextual Spring Cursor)
- **In Framer**: Go to the **Assets** tab (left sidebar) → **Code** → click **"+"** → name it `CustomCursor.tsx`.
- Copy all contents from [`framer/CustomCursor.tsx`](file:///C:/Users/ADMIN/.gemini/antigravity/scratch/manjusha-designs/framer/CustomCursor.tsx) and paste it into the editor.
- Drag `CustomCursor` anywhere onto your Framer page.

### 2. `BeforeAfterSlider.tsx` (Interactive College ERP Slider)
- **In Framer**: Go to **Assets** → **Code** → click **"+"** → name it `BeforeAfterSlider.tsx`.
- Copy contents from [`framer/BeforeAfterSlider.tsx`](file:///C:/Users/ADMIN/.gemini/antigravity/scratch/manjusha-designs/framer/BeforeAfterSlider.tsx).
- Drag the component into your project section, and use the property inspector on the right to customize the before/after images and labels!

### 3. `ColorMoodPalette.tsx` (Interactive Floating Vibe Palette)
- **In Framer**: Go to **Assets** → **Code** → click **"+"** → name it `ColorMoodPalette.tsx`.
- Copy contents from [`framer/ColorMoodPalette.tsx`](file:///C:/Users/ADMIN/.gemini/antigravity/scratch/manjusha-designs/framer/ColorMoodPalette.tsx).
- Place it in your Hero section. Users can hover over `CURIOUS`, `CREATIVE`, `CHAOTIC`, `DETAIL-OBSESSED`, `EXPERIMENTAL` to shift themes.

### 4. `ProcessRoadmap.tsx` (From Chaos -> Clarity 7-Stage Timeline)
- **In Framer**: Go to **Assets** → **Code** → click **"+"** → name it `ProcessRoadmap.tsx`.
- Copy contents from [`framer/ProcessRoadmap.tsx`](file:///C:/Users/ADMIN/.gemini/antigravity/scratch/manjusha-designs/framer/ProcessRoadmap.tsx).
- Drop it into your About / Process section.

---

## 🗂 Method 3: Setting Up Framer CMS Collections

To make your portfolio 100% dynamic in Framer:

### 1. "Projects" CMS Collection
- **Fields**:
  - `Title` (Formatted text)
  - `Category` (Single line)
  - `Subtitle` (Single line)
  - `Thumbnail` (Image)
  - `Hero Image` (Image)
  - `Description` (Plain text)
  - `Tags` (Array / text)
  - `Case Study Markdown / Content` (Rich Text)
  - `Prototype URL` (Link)

### 2. "Paintings" CMS Collection
- **Fields**:
  - `Title` (Formatted text)
  - `Medium` (Single line: e.g. "Acrylic on Linen Canvas")
  - `Dimensions` (Single line: e.g. "24 × 32 in")
  - `Year` (Single line: e.g. "2025")
  - `Artwork Image` (Image)
  - `Description` (Plain text)

### 3. "DIY Crafts" CMS Collection
- **Fields**:
  - `Title` (Formatted text)
  - `Badge` (Single line: "made this instead of buying it.")
  - `What I Made` (Plain text)
  - `How I Made It` (Plain text)
  - `What I Learned` (Plain text)

---

## 🎨 Global Styles & Typography in Framer

In your Framer project settings:
- **Primary Display Font**: `Outfit` (Bold / Extra Bold / Black)
- **Body Font**: `Plus Jakarta Sans` (Regular / Medium / SemiBold)
- **Handwritten Accent**: `Caveat` (Bold)
- **Monospace Tag**: `Space Grotesk` (Bold)

### Color Styles
- **Cream Base**: `#faf7f2`
- **Electric Purple**: `#7928ca`
- **Cobalt Blue**: `#0055ff`
- **Coral Orange**: `#ff4d4f`
- **Hot Pink**: `#ff2e93`
- **Fresh Green**: `#10b981`
- **Ink Strong**: `#181523`
