# JavaScript MineSweeper

A browser-based Minesweeper game in two versions:

- **[`web/`](web/)**: the current version, rebuilt in plain HTML, CSS and JavaScript. The game rules (`board.js`) are separate from the drawing and input code (`ui.js`) and have unit tests.
- **[`minesweeper/`](minesweeper/)**: the original, built in **Adobe Animate** (HTML5 Canvas) and exported to JavaScript using [CreateJS](https://createjs.com/). It was one of my early programming projects and is kept for reference.

<!-- Add a gameplay GIF here once recorded, e.g.:
![Gameplay](media/gifs/gameplay.gif)
-->

## Features

- **Custom board size** – choose the board height and width
- **Custom bomb count** – set how many mines are on the board
- **Safe first click** – mines are placed after your first click, so it never hits a bomb and opens an empty area whenever the board has room
- **Flagging** – right-click a tile, or toggle flag mode with Shift, with a live flag counter (`flags left / total bombs`)
- **Chording** – click a number whose flags are all placed to open the rest of its neighbours
- **Two board-loading styles**
  - **Instant** – the whole board appears at once
  - **Timed** – tiles are added one by one in an animation
- **Flood fill** – clicking an empty tile opens up the whole surrounding empty area
- **Sound effects** for explosions, winning and losing
- Win and lose screens

## How to Play

1. Open the game and enter the board **height**, **width** and **number of bombs**.
2. Pick a loading style (**Instant** or **Timed**) and press **Play**.
3. Click tiles to reveal them. Numbers show how many bombs touch that tile.
4. Right-click a tile to flag it, or press **Shift** to toggle flag mode and left-click to place or remove flags.
5. Reveal every safe tile without hitting a bomb to win.

### Controls

| Input | Action |
| --- | --- |
| Left click | Reveal a tile (or place/remove a flag while in flag mode) |
| Right click | Place/remove a flag (`web/` version) |
| Left click on a number | Chord: open its neighbours once its flags are placed (`web/` version; the original uses double click) |
| Shift | Toggle flag mode on/off |

## Running the Game

Both versions are static web pages, but browsers block JavaScript modules and some asset loading when a page is opened straight from the file system, so run them through a local web server.

**Current version (`web/`):**

```bash
cd web
python -m http.server 8000   # or: npx serve .
```

Then open <http://localhost:8000/>. It has no dependencies and needs no internet connection.

To run the unit tests for the game rules (Node.js 20+):

```bash
cd web
npm test
```

**Original Animate version (`minesweeper/`):**

```bash
cd minesweeper
python -m http.server 8000   # or: npx serve .
```

Then open <http://localhost:8000/minesweeper%20For%20fun.html>. An internet connection is needed the first time, since CreateJS and jQuery are loaded from CDNs.

You can also use the **Live Server** extension in VS Code: right-click an `.html` file and choose **Open with Live Server**.

## Screenshots

<!-- Add screenshots here, e.g.:
| Setup screen | Gameplay | Win screen |
| --- | --- | --- |
| ![Setup](media/screenshots/setup.png) | ![Gameplay](media/screenshots/gameplay.png) | ![Win](media/screenshots/win.png) |
-->

*Coming soon.*

## Project Structure

```
.
├── media/                        # Screenshots and GIFs for this README
│   ├── gifs/
│   └── screenshots/
├── web/                          # Current version (plain HTML/CSS/JS)
│   ├── index.html
│   ├── src/
│   │   ├── board.js              # Game rules: mines, counts, flood fill, flags, chording, win/loss
│   │   ├── ui.js                 # Drawing, input, sounds, timed loading
│   │   └── style.css
│   ├── test/board.test.js        # Unit tests for board.js (node --test)
│   └── sounds/
└── minesweeper/                  # Original Adobe Animate version
    ├── minesweeper For fun.fla   # Adobe Animate source file
    ├── minesweeper For fun.html  # Page that hosts the game (+ global scripts)
    ├── minesweeper For fun.js    # Animate export: symbols, timeline and game logic
    ├── components/               # Animate UI components (text inputs, radio buttons)
    ├── images/                   # Sprite atlases
    └── sounds/                   # Explosion, win and lose sound effects
```

## Editing the Animate Version

- **Graphics, layout and timeline code:** open `minesweeper For fun.fla` in Adobe Animate and re-publish. Publishing overwrites the `.html` and `.js` files.
- **Quick code changes:** edit `minesweeper For fun.js` / `minesweeper For fun.html` directly. These edits will be lost if the project is re-published from Animate, so copy them back into the `.fla` too.

## Planned Improvements

- [x] Clean up and optimize the game logic (rebuilt in `web/`)
- [x] Right-click to flag (instead of only toggling flag mode)
- [ ] Add gameplay GIFs and screenshots

## Built With

- Plain HTML, CSS and JavaScript (`web/`)
- [Adobe Animate](https://www.adobe.com/products/animate.html) (HTML5 Canvas)
- [CreateJS](https://createjs.com/) (EaselJS, TweenJS, SoundJS, PreloadJS)
- [jQuery](https://jquery.com/)

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
