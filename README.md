# Petals & Post 💌

**Live Website (Always On — Firebase Hosting):** [https://petals-and-post-letters.web.app](https://petals-and-post-letters.web.app)

A **Midnight Blue + Ivory** Python (Flask) web application where anyone can drop a heartfelt **full letter** (`2000` chars) or **short message** (`800` chars) for their loved ones—**anonymously or with their name**—adorned with hand-tied botanical bouquets, emojis, custom color washes, handcrafted fonts, and embossed wax seals.

## Live Links
- **Home / Letter Wall:** [https://petals-and-post-letters.web.app](https://petals-and-post-letters.web.app)
- **Compose Studio:** [https://petals-and-post-letters.web.app/write](https://petals-and-post-letters.web.app/write)
- **Sample Sealed Envelope:** [https://petals-and-post-letters.web.app/m/midnight-promise](https://petals-and-post-letters.web.app/m/midnight-promise)
- **Python/Flask Mirror (Render):** [https://petals-and-post.onrender.com](https://petals-and-post.onrender.com)

## Major Features
1. **Interactive 3D Envelope Animation:** Recipients land on a textured sealed envelope stamped with a custom wax seal and hanging `With Love ♡` tag. Clicking breaks the seal with floating petals and sparkles, flips the flap open in 3D, slides the card upward, and reveals the full personalized letter—with **Re-seal Envelope** replay and a **Send Warmth** counter.
2. **Live Card Preview:** While composing at `/write`, every word, flower stem, emoji, color palette, wash, font, paper texture, recipient, and wax seal updates instantaneously in a sticky preview (toggle between **Open Card** and **Sealed Envelope**).
3. **Bouquet Builder (3–6 Flowers):** Mix up to 6 botanical stems (repeats welcome!), pick one-click bouquet presets, and customize the ribbon bow color.
4. **Color Studio & Dark Mode:** 10 harmonized color-theory palettes, 4 paper color washes (*Solid*, *Soft Ombré*, *Corner Glow*, *Watercolor*), custom color pickers, plus an **Ivory ↔ Midnight Blue** site-wide theme toggle.
5. **12 Handcrafted Letter Fonts:** *Editorial*, *Classic Book*, *Handwritten*, *Calligraphy*, *Royal Script*, *Parisian*, *Feather Pen*, *Marker Note*, *Scrapbook*, *Notebook*, *Typewriter*, and *Regal Serif*.
6. **Wax Seal Designer:** 5 shapes (*Wavy Wax*, *Round*, *Heart*, *Hexagon*, *Diamond*) × 4 finishes (*Glossy*, *Matte*, *Gold Rim*, *Marbled*) × 9 embossed emblems + custom wax colors.
7. **Responsive Design:** Mobile-friendly layouts with a slide-down navigation drawer and subtle watercolor botanical framing.

## Run Locally

```bash
pip install -r requirements.txt
python app.py
```

Open `http://127.0.0.1:5000`.
