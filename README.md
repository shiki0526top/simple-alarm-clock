# Simple Alarm Clock

A minimal browser-based alarm clock built with vanilla HTML, CSS, and JavaScript. No build step, no dependencies — just open `index.html` in a browser.

## Features

- Live digital clock (HH:MM:SS)
- Set an alarm to any time of day
- Beep sound generated via the Web Audio API (no audio files)
- Clear, distraction-free UI

## Usage

1. Open `index.html` in your browser, or serve the folder with any static file server.
2. Pick a time and press **セット (Set)**.
3. When the alarm fires, press **止める (Stop)** to silence it.

## Tech

- HTML / CSS / vanilla JavaScript
- Web Audio API (`AudioContext` + `OscillatorNode`)
- No frameworks, no build tools, no npm

## License

MIT
