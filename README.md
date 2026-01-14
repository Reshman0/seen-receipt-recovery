# 💔 Gönül Alma (Reconciliation App)

A playful, interactive, single-page microsite designed to help you apologize to your partner/friend in a cute and "scientific" way.

Perfect for turning a "seen/read receipt" accident or a small argument into a sweet reconciliation moment.

## 🌟 Features

- **5-Step Interactive Flow:**
  1.  **Incident Report:** Acknowledging the mistake playfully.
  2.  **Intent Test:** A "scientific" slider that proves you had no bad intentions.
  3.  **Sentence Puzzle:** Completing the apology sentence (gamified).
  4.  **Compensation Menu:** Choosing a way to make it up (Coffee, Dessert, Movie).
  5.  **Peace Treaty:** A final heart button with confetti and options to accept (or play hard to get).
- **Gamified Score:** Earn "Reconciliation Points" as you progress.
- **Mobile First:** Designed to look great on phones.
- **Offline Ready:** Zero external dependencies (no CDNs, no frameworks).

## 🚀 How to Use

### Quick Start
1.  Download this repository.
2.  Open `index.html` in any web browser.
3.  That's it!

### Hosting
Since this is a static site (HTML/CSS/JS), you can host it for free on:
*   **GitHub Pages** (Settings > Pages > Source: main)
*   **Netlify** (Drag and drop the folder)
*   **Vercel**

## 🎨 Customization Guide

### 1. Changing the Name (Easiest)
You don't need to touch the code to change the name! Just add `?name=YOUR_NAME` to the end of the URL.

**Example:**
`https://your-site.com/?name=Ayşe`

### 2. Changing the Texts (Intermediate)
All the text content is in `index.html`. You can open it in any text editor (Notepad, VS Code) and change the Turkish text to any language you want.

*   **Scene 1:** Search for "Olay Raporu" to change the incident details.
*   **Scene 3:** Search for "Cümleyi Tamamla" to change the fill-in-the-blank game.

### 3. Modifying Logic & Options (Advanced)
Open `assets/js/app.js` to change the game behavior.

**To change the "Sentence Puzzle" answers:**
Look for `initScene3()` in `app.js`:
```javascript
const correctAnswers = ["seviyorum", "lütfen"]; // Change these words
```
*Note: Make sure your HTML buttons in Scene 3 match these words.*

**To change the Compensation Menu options:**
1.  Edit the text/icons in `index.html` (inside `#scene-4`).
2.  If you add/remove items, the logic in `app.js` (`initScene4`) is generic and should still work, but check the `data-id` attributes.

## 📂 Project Structure

```
/
├── index.html          # The main entry point
├── assets/
│   ├── css/
│   │   └── styles.css  # Colors, fonts, and animations
│   └── js/
│       ├── app.js      # Game logic and state management
│       └── confetti.js # Confetti effect utility
└── README.md           # This file
```

## 📄 License
Feel free to use and modify this for your own apologies! Good luck! 🍀
