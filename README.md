# 🎮 GameNight

> Self-hosted multiplayer party games for your living room. No internet. No accounts. Just fun.

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Socket.io](https://img.shields.io/badge/Socket.io-4.7-010101?style=flat-square&logo=socketdotio)](https://socket.io)
[![Express](https://img.shields.io/badge/Express-4.18-000000?style=flat-square&logo=express)](https://expressjs.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-7c3aed?style=flat-square)](LICENSE)
[![Games](https://img.shields.io/badge/games-8-blueviolet?style=flat-square)](#-games)
[![Multiplayer](https://img.shields.io/badge/play-local%20network-0ea5e9?style=flat-square)](#-network-play)
[![No frameworks](https://img.shields.io/badge/frontend-vanilla%20JS-f59e0b?style=flat-square)](#)

---

```
  ██████╗  █████╗ ███╗   ███╗███████╗███╗   ██╗██╗ ██████╗ ██╗  ██╗████████╗
 ██╔════╝ ██╔══██╗████╗ ████║██╔════╝████╗  ██║██║██╔════╝ ██║  ██║╚══██╔══╝
 ██║  ███╗███████║██╔████╔██║█████╗  ██╔██╗ ██║██║██║  ███╗███████║   ██║   
 ██║   ██║██╔══██║██║╚██╔╝██║██╔══╝  ██║╚██╗██║██║██║   ██║██╔══██║   ██║   
 ╚██████╔╝██║  ██║██║ ╚═╝ ██║███████╗██║ ╚████║██║╚██████╔╝██║  ██║   ██║   
  ╚═════╝ ╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝╚═╝  ╚═══╝╚═╝ ╚═════╝ ╚═╝  ╚═╝   ╚═╝  
```

**GameNight** turns any device on your local network into a party game console.  
Run one command → share the URL → play instantly.

---

## 🎲 Games

| | Game | Players | Vibe |
|--|------|---------|------|
| 🔪 | **Mongolpuri** | 4–15 | Social deduction — lies, trust, and midnight murder |
| 🃏 | **UNO** | 2+ | Classic card game with skips, reverses, and wild cards |
| 🧠 | **Quiz** | 2+ | 15-question trivia from the internet — faster answers score more |
| 🤖 | **AI Interview Prep** | 1+ | AI & ML interview questions with explanations — practice solo or compete |
| 🧩 | **DSA Prep** | 1+ | Data structures & algorithms interview questions, some with code snippets |
| 🔍 | **Code Detective** | 1+ | Read code: predict the output, the runtime error, or spot the bug |
| ⭕ | **Tic Tac Toe** | 2+ | Classic 1v1 with score tracking and match formats |
| 🎨 | **Scribble** | 3+ | Draw a word while your friends race to guess it |

---

## ✨ Features

- 🌐 **Fully local** — runs on your LAN, no internet required after setup
- 📱 **Works everywhere** — phone, tablet, laptop — any browser
- 🏠 **Room codes** — create a room, share the 6-letter code or invite link, done
- 🔗 **Smart invite links** — link pre-fills the room code and shows only the game being joined
- 🎭 **100 avatars** — auto-assigned by name for known players, random for new ones; open a modal to browse and change
- 💾 **Remembered preferences** — name and avatar are saved and restored on your next visit
- ⚙️ **Configurable** — host adjusts timers, rounds, match format before game starts
- 📖 **Built-in rules** — tap "How to Play" to learn any game
- 🔄 **Reconnect support** — refresh the page and jump back in
- 🏆 **All-time leaderboard** — every player gets an Elo rating per game (starting at 1000) plus wins and games played, saved on the server in `data/ratings.json` across restarts. Players are identified by name. Open it from **🏆 Leaderboard** on the home or lobby screen.
- 👻 **Spectator mode** — eliminated players watch the action
- 🌙 **Dark UI** — polished animations, countdown timers, role cards

---

## 🚀 Quick Start

### Prerequisites

- [Node.js 18+](https://nodejs.org/en/download)

### Install

```bash
git clone <repo-url>
cd gamenight
npm install
```

### Run

| Platform | Command |
|----------|---------|
| Windows | Double-click `start.bat` or run it in terminal |
| macOS / Linux | `./start.sh` |
| Anywhere | `npm start` |

Open **[http://localhost:4000](http://localhost:4000)** in your browser.

---

## 🌐 Network Play

When the server starts it prints every URL your friends can use:

```
🎮  GameNight is live!

  Local:    http://localhost:4000
  Network:  http://192.168.1.42:4000   ← share this!
  Network:  http://10.0.0.5:4000
```

Anyone on the **same WiFi or LAN** can open the Network URL directly — no setup needed on their end.

The server also advertises itself via **mDNS (Bonjour)**, so on most devices you can use the stable hostname instead:

```
http://gamenight.local:4000
```

> **Tip:** `gamenight.local` works on macOS, iOS, Android, and most Linux desktops out of the box. Windows may need [Bonjour for Windows](https://support.apple.com/kb/DL999). If it doesn't resolve, fall back to the IP shown in the terminal.

---

## ⚙️ Game Settings

The room creator can tune settings in the lobby before the game starts. Everyone else sees the current configuration.

| Game | Configurable |
|------|-------------|
| 🎨 Scribble | Draw time (40–120 s) · Rounds (2–5) · Word choices per turn (2–4) |
| 🔪 Mongolpuri | Discussion time · Voting time |
| ⭕ Tic Tac Toe | Free play · Best of 3 / 5 / 7 |
| 🃏 UNO | No configurable settings — standard rules apply |
| 🧠 Quiz | Questions (10 / 15 / 20 / 25) · Time per question (10 / 15 / 20 / 30 s) |
| 🤖 AI Interview Prep | Questions (10 / 15 / 20 / 25) · Time per question (15 / 20 / 30 / 45 / 60 s) |
| 🧩 DSA Prep | Questions (10 / 15 / 20 / 25) · Time per question (15 / 20 / 30 / 45 / 60 s) |
| 🔍 Code Detective | Questions (10 / 15 / 20 / 25) · Time per question (20 / 30 / 45 / 60 / 90 s) |

---

## 📖 How to Play

Rules are built into the app — click **"How to Play"** on any screen. Here's the quick version:

### 🔪 Mongolpuri
Players are secretly assigned **Killer**, **Doctor**, or **Villager**. Roles are hidden by default — tap your role card to reveal it. Each night, every player confirms they are awake (villagers tap "I'm awake"; killer and doctor choose their target). Once all players have acted, the server waits a random delay then resolves the night. At dawn the village debates during a timed discussion, then votes to eliminate a suspect. Villagers win by voting out the Killer. The Killer wins by reducing the living players to two.

In larger games there may be **multiple Doctors** — roughly one per five players — to keep the game balanced.

### 🃏 UNO
Standard UNO rules. Each player starts with 7 cards. On your turn, play a card that matches the top discard by color or value, or draw one from the deck. Special cards: **Skip** ends the next player's turn, **Reverse** flips direction, **+2** forces the next player to draw two, **Wild** lets you choose the active color, **Wild +4** does the same and forces a four-card draw. First player to empty their hand wins. Your name is displayed in the top-left of the game header.

### 🧠 Quiz
The server fetches questions from the [Open Trivia Database](https://opentdb.com) at game start and sorts them easy → medium → hard. While questions are loading, players see a "Fetching questions…" screen; the first question appears automatically once the fetch completes (usually under a second, up to ~6 s if the API rate-limits). Each question shows 4 lettered options (A–D) with a countdown timer. Correct answers score 500–1000 points based on speed — the first player to answer correctly earns a +200 bonus (marked with ⚡). After each question the correct answer is revealed with animations alongside the updated leaderboard. The game-over ranking table shows each player's correct-answer count alongside their total score. Requires internet access when starting the game.

### 🤖 AI Interview Prep
Quiz-style practice for AI/ML interviews, playable solo. Questions come from a built-in bank of 600+ questions (100+ per topic, no internet needed) covering ML fundamentals, deep learning, LLMs & GenAI, model evaluation, statistics and MLOps. Each game mixes easy, medium and hard questions, ordered from easiest to hardest, and each question shows its topic. Scoring matches Quiz. After each answer is revealed, a short explanation of the concept is shown for about 9 seconds. To add questions, append entries to the matching topic file in `aiprep/`.

### 🧩 DSA Prep
Quiz-style data structures and algorithms practice, playable solo. It covers complexity, arrays & hashing, linked lists/stacks/queues, trees & heaps, graphs, sorting & searching, and DP/greedy/recursion: 737 questions, 100+ per topic, in `dsa/` (one file per topic). Some questions include a code snippet. Scoring and explanations work as in AI Interview Prep.

### 🔍 Code Detective
Code-reading practice in Python, JavaScript, Java and C++: 353 questions in `codeprep/`. There are three question types, each with 100+ questions: **output** (what does it print?), **runtime error** (what happens when it runs? Sometimes the answer is that it runs fine) and **bug hunt** (what's wrong with it?). Snippets are shown in a code block. Every output and runtime-error answer is checked by running the snippet: `node scripts/verify-codeprep.js` (needs `python` and `node`).

### 🎨 Scribble
One player draws a secret word on a shared canvas while everyone else types guesses in the chat. Faster correct guesses = more points. The drawer earns bonus points for each correct guesser. Hints appear as time runs low. Roles rotate every turn.

### ⭕ Tic Tac Toe
Classic 3×3 grid. Get three of your symbol in a row (horizontal, vertical, or diagonal) to win. X always goes first. Symbols swap each game. In match formats, first to reach the win target takes the match. Supports single-elimination tournaments for groups.

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Runtime | Node.js |
| HTTP server | Express |
| Realtime | Socket.io (WebSockets) |
| Drawing | HTML5 Canvas API |
| Frontend | Vanilla JS, pure CSS |
| Styles | CSS custom properties, no framework |

---

## 📁 Structure

```
gamenight/
├── server.js            # All game logic + Socket.io events
├── aiprep-questions.js  # Loads the AI Interview Prep question bank
├── aiprep/              # Question bank, one file per topic
├── ratings.js           # All-time Elo ratings (saved to data/ratings.json)
├── dsa-questions.js     # Loads the DSA Prep question bank
├── dsa/                 # DSA questions, one file per topic
├── codeprep-questions.js # Loads the Code Detective question bank
├── codeprep/            # Code Detective questions: output, runtime, bugs
├── scripts/
│   └── verify-codeprep.js # Runs every snippet to check the stored answers
├── public/
│   ├── index.html       # Single-page app shell
│   ├── style.css        # Dark theme, animations
│   └── js/
│       ├── app.js           # Socket setup · lobby · views · avatars · settings
│       ├── killerdoctor.js  # Mongolpuri client UI
│       ├── tictactoe.js     # Tic Tac Toe client UI
│       ├── scribble.js      # Scribble canvas + chat
│       ├── uno.js           # UNO client UI
│       └── quiz.js          # Quiz, AI Interview Prep, DSA Prep, Code Detective UI
├── start.bat            # Windows one-click launcher
├── start.sh             # macOS / Linux launcher
└── package.json
```

---

## 📝 License

MIT — do whatever you want with it.

---

*No cloud. No tracking. No nonsense. Just game night.*
