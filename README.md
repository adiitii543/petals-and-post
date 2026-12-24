# Petals & Post

A warm, color-theory-crafted Python (Flask) web application where anyone can drop a heartfelt **full letter** or **short message** for their loved ones—**anonymously or with their name**—adorned with hand-drawn botanical flowers, emojis, custom paper textures, calligraphy fonts, and wax seals.

## Major Features

1. **Interactive Envelope Animation**: Recipients land on a sealed 3D envelope stamped with a custom embossed wax seal. Clicking it bursts petals & sparkles, pops the wax seal, flips open the top flap in 3D, slides the card out, and expands into the full personalized letter. Includes a **Re-seal Envelope** button to replay anytime and a **Send Warmth** heart counter.
2. **Live Card Preview**: While composing at `/write`, every keystroke, flower, emoji, color palette, font, paper texture, recipient, and signature updates instantaneously in a sticky live preview (toggleable between **Open Card** and **Sealed Envelope**).

## Run Locally

```bash
pip install -r requirements.txt
python app.py
```

Open `http://127.0.0.1:5000`.

## Deploy Live (Free Hosting)

This repo includes `requirements.txt` and `Procfile`, ready for **Render**, **Railway**, or **PythonAnywhere**:

- **Render / Railway**: Connect the folder as a Python Web Service with start command `gunicorn app:app --bind 0.0.0.0:$PORT`.
- **Environment variables** (optional): `PORT` (default `5000`), `DATA_DIR` (directory for `petals.db`).
