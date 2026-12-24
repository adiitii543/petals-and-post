import json
import os
import re
import secrets
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from flask import Flask, jsonify, render_template, request, url_for

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = Path(os.environ.get("DATA_DIR", BASE_DIR))
DB_PATH = DATA_DIR / "petals.db"

app = Flask(__name__)
app.config["JSON_SORT_KEYS"] = False

HEX_RE = re.compile(r"^#[0-9A-Fa-f]{6}$")

ALLOWED_THEMES = {
    "rose-sage",
    "midnight-gold",
    "lavender-cream",
    "terracotta-linen",
    "ocean-pearl",
    "blush-butter",
    "matcha-honey",
    "burgundy-gold",
    "sky-marigold",
    "espresso-cream",
}
ALLOWED_FORMATS = {"short", "letter"}
ALLOWED_FONTS = {
    "playfair",
    "lora",
    "caveat",
    "dancing",
    "greatvibes",
    "parisienne",
    "sacramento",
    "kalam",
    "indieflower",
    "shadows",
    "specialelite",
    "cinzel",
}
ALLOWED_PAPERS = {"clean", "lined", "dotted", "deckle"}
ALLOWED_BG_STYLES = {"solid", "ombre", "corner-glow", "watercolor"}
ALLOWED_FLOWERS = {
    "rose",
    "tulip",
    "lavender",
    "sunflower",
    "daisy",
    "peony",
    "sakura",
    "eucalyptus",
}
ALLOWED_FLOWER_LAYOUTS = {"corners", "bouquet", "frame"}
ALLOWED_SEAL_EMBLEMS = {
    "heart",
    "star",
    "leaf",
    "sparkle",
    "crown",
    "butterfly",
    "flower",
    "moon",
    "infinity",
}
ALLOWED_SEAL_SHAPES = {"circle", "scallop", "heart", "hex", "diamond"}
ALLOWED_SEAL_STYLES = {"gloss", "matte", "gold-rim", "marbled"}


def get_db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def ensure_columns(conn: sqlite3.Connection) -> None:
    """Safely add new customization columns to existing databases."""
    existing = {row["name"] for row in conn.execute("PRAGMA table_info(notes)").fetchall()}
    additions = [
        ("card_bg", "TEXT NOT NULL DEFAULT ''"),
        ("card_ink", "TEXT NOT NULL DEFAULT ''"),
        ("env_color", "TEXT NOT NULL DEFAULT ''"),
        ("accent_color", "TEXT NOT NULL DEFAULT ''"),
        ("bg_style", "TEXT NOT NULL DEFAULT 'solid'"),
        ("seal_shape", "TEXT NOT NULL DEFAULT 'scallop'"),
        ("seal_style", "TEXT NOT NULL DEFAULT 'gloss'"),
        ("ribbon_color", "TEXT NOT NULL DEFAULT ''"),
    ]
    for col, ddl in additions:
        if col not in existing:
            conn.execute(f"ALTER TABLE notes ADD COLUMN {col} {ddl}")


def init_db() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with get_db() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS notes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT UNIQUE NOT NULL,
                format TEXT NOT NULL DEFAULT 'letter',
                recipient TEXT NOT NULL,
                greeting TEXT NOT NULL DEFAULT '',
                message TEXT NOT NULL,
                closing TEXT NOT NULL DEFAULT '',
                sender TEXT NOT NULL DEFAULT '',
                is_anonymous INTEGER NOT NULL DEFAULT 0,
                theme TEXT NOT NULL DEFAULT 'rose-sage',
                font TEXT NOT NULL DEFAULT 'playfair',
                paper TEXT NOT NULL DEFAULT 'clean',
                flowers TEXT NOT NULL DEFAULT '[]',
                flower_layout TEXT NOT NULL DEFAULT 'corners',
                emojis TEXT NOT NULL DEFAULT '[]',
                seal_color TEXT NOT NULL DEFAULT '#8C3B4A',
                seal_emblem TEXT NOT NULL DEFAULT 'heart',
                is_public INTEGER NOT NULL DEFAULT 1,
                warmth_count INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL,
                card_bg TEXT NOT NULL DEFAULT '',
                card_ink TEXT NOT NULL DEFAULT '',
                env_color TEXT NOT NULL DEFAULT '',
                accent_color TEXT NOT NULL DEFAULT '',
                bg_style TEXT NOT NULL DEFAULT 'solid',
                seal_shape TEXT NOT NULL DEFAULT 'scallop',
                seal_style TEXT NOT NULL DEFAULT 'gloss',
                ribbon_color TEXT NOT NULL DEFAULT ''
            )
            """
        )
        ensure_columns(conn)
        conn.execute(
            "CREATE INDEX IF NOT EXISTS idx_notes_public ON notes (is_public, created_at DESC)"
        )

        count = conn.execute("SELECT COUNT(*) FROM notes").fetchone()[0]
        if count == 0:
            seed_notes(conn)
        conn.commit()


def seed_notes(conn: sqlite3.Connection) -> None:
    now = datetime.now(timezone.utc)
    samples = [
        {
            "slug": "for-maya-garden",
            "format": "letter",
            "recipient": "Maya",
            "greeting": "My dearest Maya,",
            "message": (
                "Thank you for being the calmest room in a loud world. "
                "Every ordinary Tuesday feels softer when I get to share a cup of tea and a story with you.\n\n"
                "I hope today wraps you in the exact warmth you effortlessly give everyone around you."
            ),
            "closing": "Always in your corner,",
            "sender": "Daniel",
            "is_anonymous": 0,
            "theme": "rose-sage",
            "font": "playfair",
            "paper": "deckle",
            "flowers": ["rose", "peony", "eucalyptus", "rose"],
            "flower_layout": "bouquet",
            "emojis": ["💌", "✨", "🌿"],
            "seal_color": "#8C3B4A",
            "seal_emblem": "heart",
            "seal_shape": "scallop",
            "seal_style": "gold-rim",
            "bg_style": "watercolor",
            "is_public": 1,
            "warmth_count": 24,
        },
        {
            "slug": "midnight-promise",
            "format": "short",
            "recipient": "The one who stayed",
            "greeting": "",
            "message": (
                "You probably never realized how much a simple 'text me when you get home' "
                "meant to me this winter. Thank you for noticing the quiet things."
            ),
            "closing": "",
            "sender": "",
            "is_anonymous": 1,
            "theme": "midnight-gold",
            "font": "lora",
            "paper": "clean",
            "flowers": ["sakura", "daisy", "eucalyptus"],
            "flower_layout": "bouquet",
            "emojis": ["🌙", "⭐", "🤍"],
            "seal_color": "#C69C53",
            "seal_emblem": "moon",
            "seal_shape": "hex",
            "seal_style": "gold-rim",
            "bg_style": "corner-glow",
            "is_public": 1,
            "warmth_count": 38,
        },
        {
            "slug": "lavender-sunday",
            "format": "letter",
            "recipient": "Mom",
            "greeting": "Dear Mom,",
            "message": (
                "I still hear your laugh whenever I burn the toast or find a forgotten sweater in the closet.\n\n"
                "Thank you for planting patience in me long before I knew how to grow it myself. "
                "I love you more than any card could ever fit."
            ),
            "closing": "With all my love,",
            "sender": "Aarav",
            "is_anonymous": 0,
            "theme": "lavender-cream",
            "font": "caveat",
            "paper": "lined",
            "flowers": ["lavender", "eucalyptus"],
            "flower_layout": "frame",
            "emojis": ["💜", "🌸", "☀️"],
            "seal_color": "#645084",
            "seal_emblem": "leaf",
            "seal_shape": "circle",
            "seal_style": "marbled",
            "bg_style": "solid",
            "is_public": 1,
            "warmth_count": 41,
        },
        {
            "slug": "sunlit-note",
            "format": "short",
            "recipient": "Nadia",
            "greeting": "",
            "message": (
                "Just a tiny reminder from across the city: you are doing wonderfully, "
                "you deserve soft mornings, and your smile still lights up every room."
            ),
            "closing": "",
            "sender": "Your secret admirer",
            "is_anonymous": 1,
            "theme": "terracotta-linen",
            "font": "dancing",
            "paper": "dotted",
            "flowers": ["sunflower", "tulip", "daisy"],
            "flower_layout": "corners",
            "emojis": ["🌻", "🧡", "✨"],
            "seal_color": "#964B32",
            "seal_emblem": "sparkle",
            "seal_shape": "diamond",
            "seal_style": "gloss",
            "bg_style": "ombre",
            "is_public": 1,
            "warmth_count": 19,
        },
        {
            "slug": "ocean-breeze-note",
            "format": "short",
            "recipient": "Leo",
            "greeting": "",
            "message": (
                "Miles apart doesn't mean distant. Every time the sky turns pale blue before dusk, "
                "I think of our long walks by the pier and smile."
            ),
            "closing": "",
            "sender": "Elena",
            "is_anonymous": 0,
            "theme": "ocean-pearl",
            "font": "lora",
            "paper": "deckle",
            "flowers": ["daisy", "eucalyptus", "sakura"],
            "flower_layout": "bouquet",
            "emojis": ["🌊", "🐚", "💙"],
            "seal_color": "#33606E",
            "seal_emblem": "heart",
            "seal_shape": "heart",
            "seal_style": "matte",
            "bg_style": "corner-glow",
            "is_public": 1,
            "warmth_count": 16,
        },
        {
            "slug": "blush-morning",
            "format": "letter",
            "recipient": "Bestie",
            "greeting": "Hey sunshine,",
            "message": (
                "Remember when we thought we had to figure everything out by twenty-two? "
                "Look at us now—still laughing until our ribs hurt, still celebrating every tiny win together.\n\n"
                "Here is to a hundred more coffee dates and late-night voice notes."
            ),
            "closing": "Forever grateful,",
            "sender": "Priya",
            "is_anonymous": 0,
            "theme": "blush-butter",
            "font": "caveat",
            "paper": "dotted",
            "flowers": ["peony", "tulip", "sakura", "daisy", "eucalyptus"],
            "flower_layout": "bouquet",
            "emojis": ["🌸", "☕", "🥂"],
            "seal_color": "#B5655D",
            "seal_emblem": "crown",
            "seal_shape": "scallop",
            "seal_style": "marbled",
            "bg_style": "watercolor",
            "is_public": 1,
            "warmth_count": 29,
        },
    ]

    for i, item in enumerate(samples):
        created = datetime.fromtimestamp(
            now.timestamp() - (i * 4200), tz=timezone.utc
        ).isoformat()
        conn.execute(
            """
            INSERT INTO notes (
                slug, format, recipient, greeting, message, closing, sender,
                is_anonymous, theme, font, paper, flowers, flower_layout, emojis,
                seal_color, seal_emblem, seal_shape, seal_style, bg_style,
                is_public, warmth_count, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                item["slug"],
                item["format"],
                item["recipient"],
                item["greeting"],
                item["message"],
                item["closing"],
                item["sender"],
                item["is_anonymous"],
                item["theme"],
                item["font"],
                item["paper"],
                json.dumps(item["flowers"]),
                item["flower_layout"],
                json.dumps(item["emojis"]),
                item["seal_color"],
                item["seal_emblem"],
                item["seal_shape"],
                item["seal_style"],
                item["bg_style"],
                item["is_public"],
                item["warmth_count"],
                created,
            ),
        )


def serialize_note(row: sqlite3.Row) -> dict:
    keys = row.keys()
    return {
        "slug": row["slug"],
        "format": row["format"],
        "recipient": row["recipient"],
        "greeting": row["greeting"],
        "message": row["message"],
        "closing": row["closing"],
        "sender": "" if row["is_anonymous"] else row["sender"],
        "is_anonymous": bool(row["is_anonymous"]),
        "theme": row["theme"],
        "font": row["font"],
        "paper": row["paper"],
        "flowers": json.loads(row["flowers"] or "[]"),
        "flower_layout": row["flower_layout"],
        "emojis": json.loads(row["emojis"] or "[]"),
        "seal_color": row["seal_color"],
        "seal_emblem": row["seal_emblem"],
        "seal_shape": row["seal_shape"] if "seal_shape" in keys else "scallop",
        "seal_style": row["seal_style"] if "seal_style" in keys else "gloss",
        "card_bg": row["card_bg"] if "card_bg" in keys else "",
        "card_ink": row["card_ink"] if "card_ink" in keys else "",
        "env_color": row["env_color"] if "env_color" in keys else "",
        "accent_color": row["accent_color"] if "accent_color" in keys else "",
        "ribbon_color": row["ribbon_color"] if "ribbon_color" in keys else "",
        "bg_style": row["bg_style"] if "bg_style" in keys else "solid",
        "is_public": bool(row["is_public"]),
        "warmth_count": row["warmth_count"],
        "created_at": row["created_at"],
    }


def make_slug(conn: sqlite3.Connection) -> str:
    for _ in range(10):
        candidate = secrets.token_urlsafe(5).lower().replace("_", "-")
        exists = conn.execute(
            "SELECT 1 FROM notes WHERE slug = ?", (candidate,)
        ).fetchone()
        if not exists:
            return candidate
    return secrets.token_hex(6)


def clean_str(val, max_len: int) -> str:
    if not isinstance(val, str):
        return ""
    return val.replace("\r\n", "\n").strip()[:max_len]


def clean_hex(val, default: str = "") -> str:
    if not isinstance(val, str):
        return default
    candidate = val.strip().upper()
    return candidate if HEX_RE.match(candidate) else default


@app.route("/health")
def health():
    return jsonify({"status": "ok"})


@app.route("/")
def index():
    with get_db() as conn:
        rows = conn.execute(
            """
            SELECT * FROM notes
            WHERE is_public = 1
            ORDER BY created_at DESC
            LIMIT 48
            """
        ).fetchall()
    notes = [serialize_note(r) for r in rows]
    featured = next((n for n in notes if n["theme"] == "midnight-gold"), None) or (notes[0] if notes else None)
    return render_template("index.html", notes=notes, featured=featured)


@app.route("/write")
def write():
    return render_template("write.html")


@app.route("/m/<slug>")
def view_note(slug: str):
    with get_db() as conn:
        row = conn.execute("SELECT * FROM notes WHERE slug = ?", (slug,)).fetchone()
    if not row:
        return render_template("not_found.html"), 404
    note = serialize_note(row)
    return render_template("view.html", note=note)


@app.route("/api/notes", methods=["GET"])
def api_list_notes():
    fmt = request.args.get("format", "all").strip().lower()
    q = request.args.get("q", "").strip().lower()[:60]
    query = "SELECT * FROM notes WHERE is_public = 1"
    params: list = []
    if fmt in ALLOWED_FORMATS:
        query += " AND format = ?"
        params.append(fmt)
    if q:
        query += " AND (LOWER(recipient) LIKE ? OR LOWER(message) LIKE ? OR LOWER(sender) LIKE ?)"
        like = f"%{q}%"
        params.extend([like, like, like])
    query += " ORDER BY created_at DESC LIMIT 60"
    with get_db() as conn:
        rows = conn.execute(query, params).fetchall()
    return jsonify({"notes": [serialize_note(r) for r in rows]})


@app.route("/api/notes", methods=["POST"])
def api_create_note():
    data = request.get_json(silent=True) or {}

    fmt = data.get("format", "letter")
    if fmt not in ALLOWED_FORMATS:
        fmt = "letter"

    recipient = clean_str(data.get("recipient", ""), 60) or "Someone Special"
    max_msg = 800 if fmt == "short" else 2000
    message = clean_str(data.get("message", ""), max_msg)
    if not message:
        return jsonify({"error": "Please write a message before sealing your envelope."}), 400

    greeting = clean_str(data.get("greeting", ""), 80) if fmt == "letter" else ""
    closing = clean_str(data.get("closing", ""), 80) if fmt == "letter" else ""

    is_anonymous = bool(data.get("is_anonymous", False))
    sender = "" if is_anonymous else clean_str(data.get("sender", ""), 50)
    if not is_anonymous and not sender:
        is_anonymous = True

    theme = data.get("theme", "rose-sage")
    if theme not in ALLOWED_THEMES:
        theme = "rose-sage"

    font = data.get("font", "playfair")
    if font not in ALLOWED_FONTS:
        font = "playfair"

    paper = data.get("paper", "clean")
    if paper not in ALLOWED_PAPERS:
        paper = "clean"

    bg_style = data.get("bg_style", "solid")
    if bg_style not in ALLOWED_BG_STYLES:
        bg_style = "solid"

    # Bouquet supports up to 6 flowers (repeats allowed!)
    raw_flowers = data.get("flowers", [])
    if not isinstance(raw_flowers, list):
        raw_flowers = []
    flowers = [f for f in raw_flowers if isinstance(f, str) and f in ALLOWED_FLOWERS][:6]

    flower_layout = data.get("flower_layout", "bouquet")
    if flower_layout not in ALLOWED_FLOWER_LAYOUTS:
        flower_layout = "bouquet"

    raw_emojis = data.get("emojis", [])
    if not isinstance(raw_emojis, list):
        raw_emojis = []
    emojis = [e.strip()[:12] for e in raw_emojis if isinstance(e, str) and e.strip()][:6]

    seal_color = clean_hex(data.get("seal_color", ""), "#8C3B4A")
    seal_emblem = data.get("seal_emblem", "heart")
    if seal_emblem not in ALLOWED_SEAL_EMBLEMS:
        seal_emblem = "heart"

    seal_shape = data.get("seal_shape", "scallop")
    if seal_shape not in ALLOWED_SEAL_SHAPES:
        seal_shape = "scallop"

    seal_style = data.get("seal_style", "gloss")
    if seal_style not in ALLOWED_SEAL_STYLES:
        seal_style = "gloss"

    card_bg = clean_hex(data.get("card_bg", ""))
    card_ink = clean_hex(data.get("card_ink", ""))
    env_color = clean_hex(data.get("env_color", ""))
    accent_color = clean_hex(data.get("accent_color", ""))
    ribbon_color = clean_hex(data.get("ribbon_color", ""))

    is_public = bool(data.get("is_public", True))
    created_at = datetime.now(timezone.utc).isoformat()

    with get_db() as conn:
        slug = make_slug(conn)
        conn.execute(
            """
            INSERT INTO notes (
                slug, format, recipient, greeting, message, closing, sender,
                is_anonymous, theme, font, paper, flowers, flower_layout, emojis,
                seal_color, seal_emblem, seal_shape, seal_style,
                card_bg, card_ink, env_color, accent_color, ribbon_color, bg_style,
                is_public, warmth_count, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)
            """,
            (
                slug,
                fmt,
                recipient,
                greeting,
                message,
                closing,
                sender,
                int(is_anonymous),
                theme,
                font,
                paper,
                json.dumps(flowers),
                flower_layout,
                json.dumps(emojis),
                seal_color,
                seal_emblem,
                seal_shape,
                seal_style,
                card_bg,
                card_ink,
                env_color,
                accent_color,
                ribbon_color,
                bg_style,
                int(is_public),
                created_at,
            ),
        )
        conn.commit()
        row = conn.execute("SELECT * FROM notes WHERE slug = ?", (slug,)).fetchone()

    note = serialize_note(row)
    note["url"] = url_for("view_note", slug=slug, _external=True)
    note["path"] = url_for("view_note", slug=slug)
    return jsonify(note), 201


@app.route("/api/notes/<slug>", methods=["GET"])
def api_get_note(slug: str):
    with get_db() as conn:
        row = conn.execute("SELECT * FROM notes WHERE slug = ?", (slug,)).fetchone()
    if not row:
        return jsonify({"error": "Note not found"}), 404
    return jsonify(serialize_note(row))


@app.route("/api/notes/<slug>/warmth", methods=["POST"])
def api_send_warmth(slug: str):
    with get_db() as conn:
        row = conn.execute(
            "SELECT warmth_count FROM notes WHERE slug = ?", (slug,)
        ).fetchone()
        if not row:
            return jsonify({"error": "Note not found"}), 404
        conn.execute(
            "UPDATE notes SET warmth_count = warmth_count + 1 WHERE slug = ?", (slug,)
        )
        conn.commit()
        updated = conn.execute(
            "SELECT warmth_count FROM notes WHERE slug = ?", (slug,)
        ).fetchone()
    return jsonify({"warmth_count": updated["warmth_count"]})


init_db()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    use_waitress = os.environ.get("USE_WAITRESS", "1") == "1"
    if use_waitress:
        from waitress import serve
        print(f"Petals & Post running on http://127.0.0.1:{port}")
        serve(app, host="0.0.0.0", port=port)
    else:
        app.run(host="0.0.0.0", port=port, debug=True)
