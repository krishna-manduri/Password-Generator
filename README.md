# Passforge — Password Generator

A secure, client-side password generator with zero dependencies. Uses the Web Crypto API for cryptographically strong randomness. No data ever leaves your browser.

![License](https://img.shields.io/badge/license-MIT-blue) ![HTML](https://img.shields.io/badge/HTML-5-orange) ![CSS](https://img.shields.io/badge/CSS-3-blue) ![JavaScript](https://img.shields.io/badge/JS-ES6+-yellow) ![Crypto](https://img.shields.io/badge/crypto-Web_Crypto_API-green)

---

## ✨ Features

- **Cryptographically secure** — uses `crypto.getRandomValues()`, not `Math.random()`
- **Configurable length** — 4 to 64 characters via slider
- **6 toggle options** — Uppercase, Lowercase, Numbers, Symbols, No Similar chars (`0O1lI`), No Repeat chars
- **Strength meter** — real-time Weak / Fair / Good / Strong indicator
- **Copy to clipboard** — one click, with visual confirmation
- **Password history** — last 10 generated passwords, each copyable
- **Keyboard shortcuts** — `G` to generate, `C` to copy
- **Fully responsive** — works on mobile, tablet, and desktop
- **Zero dependencies** — pure vanilla JS, no build step required

---

## 🚀 Quick Start

### Option 1: Open directly
```bash
git clone https://github.com/YOUR_USERNAME/password-generator.git
cd password-generator
open index.html   # macOS
# or double-click index.html on Windows/Linux
```

### Option 2: Local server (recommended)
```bash
# Python
python -m http.server 8080

# Node.js
npx serve .

# Visit http://localhost:8080
```

---

## 📁 Project Structure

```
password-generator/
├── index.html      # Markup & layout
├── style.css       # All styling & animations
├── app.js          # Generator logic, strength calc, history
└── README.md
```

---

## 🔐 How It Works

Passwords are generated entirely in the browser using the [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues):

```js
const array = new Uint32Array(length);
crypto.getRandomValues(array);   // cryptographically random bytes
// each byte maps to a character in the pool
```

This is significantly more secure than `Math.random()`, which is not cryptographically safe.

---

## ⚙️ Options

| Option | Description |
|--------|-------------|
| **Length** | Slider from 4 to 64 characters |
| **Uppercase** | Includes A–Z |
| **Lowercase** | Includes a–z |
| **Numbers** | Includes 0–9 |
| **Symbols** | Includes `!@#$%^&*()_+-=[]{}` etc. |
| **No Similar** | Excludes ambiguous chars: `0`, `O`, `1`, `l`, `I` |
| **No Repeat** | Each character used at most once |

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `G` | Generate new password |
| `C` | Copy current password |

---

## 🌐 Deploy to GitHub Pages

1. Push to GitHub
2. Go to **Settings → Pages**
3. Set source to `main` branch, `/ (root)`
4. Live at `https://YOUR_USERNAME.github.io/password-generator`

---

## 🎨 Customization

**Add more symbols** — edit the `CHARS.symbols` string in `app.js`:
```js
symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?~`"
```

**Change max length** — update the slider attribute in `index.html`:
```html
<input type="range" min="4" max="128" ... />
```

**Change theme colors** — CSS variables at the top of `style.css`:
```css
:root {
  --bg:     #f4f1eb;   /* Page background */
  --accent: #1a1714;   /* Primary accent (buttons, toggles) */
}
```

---

## 📄 License

MIT — free to use, modify, and distribute. See [LICENSE](LICENSE) for details.
