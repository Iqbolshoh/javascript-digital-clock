# 🕒 JavaScript Digital Clock

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![No dependencies](https://img.shields.io/badge/dependencies-none-lightgrey?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

**JavaScript Digital Clock** is a small **live clock** written in plain **HTML, CSS and JavaScript**. It reads your device's time and shows hours, minutes and seconds in 24-hour format on a frosted-glass card over a deep-blue gradient. It ticks exactly once per second, fits any screen from a 320 px phone to a wide desktop, and needs no build step: open `index.html` and it runs.

![JavaScript Digital Clock on desktop](./screenshots/desktop.jpg)

## 📑 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Use](#-how-to-use)
- [Getting Started](#️-getting-started)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [Contributing](#-contributing)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## 🚀 Features

- ⏱️ **Live time** — hours, minutes and seconds from the visitor's system clock, 24-hour format (`HH : MM : SS`).
- 🎯 **Ticks on the second** — the first frame is drawn at once, then each update is scheduled just after the next full second, so the clock never lags or skips.
- 🔢 **Zero-padded digits** — always two digits (`09`, not `9`), with tabular numerals so the layout doesn't jiggle as digits change.
- 🏷️ **Labelled units** — small `HOURS`, `MINUTES`, `SECONDS` captions under each pair of digits (pure CSS `::after`).
- 🧊 **Glassmorphism card** — a translucent, blurred panel over a pink and a teal accent circle on a `#08001f → #03197d` gradient.
- 📱 **Responsive** — breakpoints at 768, 480 and 330 px scale the card and the digits down; no horizontal scrolling on phones.
- ♿ **Accessible markup** — the clock is a `role="timer"` region; the decorative colons are hidden from screen readers.
- 🪶 **Zero dependencies** — about 20 lines of JavaScript, no framework, no build tools (only the Poppins web font is loaded from Google Fonts).

## 👀 Screenshots

### 💻 Desktop (1440 px)

![Desktop](./screenshots/desktop.jpg)

### 📱 Tablet and mobile

| Tablet (768 px) | Mobile (390 px) |
| :---: | :---: |
| <img src="./screenshots/tablet.jpg" alt="Clock on a tablet" width="300"> | <img src="./screenshots/mobile.jpg" alt="Clock on a phone" width="200"> |

## 🧭 How to Use

### Try it

| Action | Result |
| --- | --- |
| Open `index.html` | The current time appears at once and updates every second |
| Change your device's time or time zone | The clock follows it on the next tick |
| Resize the window or open it on a phone | The card and digits shrink to fit the screen |

### Customize

| What | Where |
| --- | --- |
| Background gradient | `body { background: linear-gradient(...) }` in `src/css/styles.css` |
| Card colour and blur | `.clock { background; backdrop-filter }` |
| Accent circles | `.container::before` (pink) and `.container::after` (teal) |
| Digit size | `.clock span { font-size: 80px }` and the media queries below it |
| Unit captions | `#hour::after`, `#min::after`, `#sec::after` |
| 12-hour format | `render()` in `src/js/script.js` — use `now.getHours() % 12 \|\| 12` for the hours |
| Font | the Google Fonts `<link>` in `index.html` and `font-family` in `styles.css` |

## 🛠️ Getting Started

### Requirements

- Any modern browser (Chrome, Firefox, Safari, Edge)
- Internet access only for the Poppins web font (the clock works without it)

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/javascript-digital-clock.git
cd javascript-digital-clock
```

### 2️⃣ Open it

Double-click `index.html`, or serve the folder locally:

```bash
python3 -m http.server 8000
```

### 3️⃣ View it in your browser

<http://localhost:8000>

## 📂 Project Structure

```
javascript-digital-clock/
├── index.html            # Clock markup: three digit spans and two colons
├── src/
│   ├── css/styles.css    # Gradient, glass card, accent circles, unit captions, breakpoints
│   └── js/script.js      # Reads the system time and redraws it on every full second
├── screenshots/          # Images used in this README
├── favicon.ico
└── LICENSE
```

## 🖥 Technologies Used

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=for-the-badge&logo=googlefonts&logoColor=white)

## 🤝 Contributing

Contributions are welcome! Some ideas:

- a 12/24-hour toggle saved in `localStorage`;
- today's date and weekday under the clock;
- a light theme with `prefers-color-scheme`;
- extra clocks for other time zones (`Intl.DateTimeFormat` with `timeZone`);
- a full-screen button for using an old tablet as a desk clock.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Commit your changes: `git commit -m "Add my idea"`.
4. Push the branch and open a pull request.

## 📜 License

This project is open-source and available under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
