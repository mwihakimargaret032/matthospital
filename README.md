# Memory Match — Card Memory Game

A small, responsive browser memory game (Concentration) implemented with plain HTML, CSS and JavaScript.

## Overview
- Click two cards to reveal them. Match all pairs to win.
- Tracks moves and elapsed time. Includes a restart button.

## Technologies Used
- HTML5
- CSS3 (Flexbox / CSS Grid)
- Vanilla JavaScript (ES6+)

No external libraries or build tools are required — the game runs in modern browsers.

## Screenshots
Add screenshots of the game here:

Desktop view:

![Screenshot desktop](./screenshots/desktop.png)b

Mobile view:

![Screenshot mobile](./screenshots/mobile.png)

Create a `screenshots/` folder and place `desktop.png` and `mobile.png` there, or remove these lines if you don't need screenshots.

## Files
- `index.html` — main markup and game layout
- `style.css` — visual styles, responsive grid, and card flip animations
- `script.js` — game logic: shuffle, flip, match detection, timer, moves

## How to Run
1. Open `index.html` directly (double-click) in your browser.
2. (Optional) Serve over a local HTTP server (recommended for strict browser settings):

```bash
# from project root
python -m http.server 8000
# open http://localhost:8000 in your browser
```

## Customization
- Change emojis: edit the `EMOJIS` array in `script.js`.
- Board size: add or remove emojis (ensure pairs) and adjust the grid in `style.css`.
- Styles & animations: edit `style.css`.

## Accessibility & Improvements
- Improve keyboard navigation and ARIA attributes for screen readers.
- Add sound effects and haptic feedback on supported devices.
- Persist best scores with `localStorage`.

## Author
- Name: _Your Name Here_
- Contact: _you@example.com_

Replace the placeholders above with your information.

## License
This project is provided as-is. Feel free to reuse and modify.

