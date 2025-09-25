# 25 + 5 Clock

A React + Tailwind solution to the FreeCodeCamp “Build a 25 + 5 Clock” front‑end project.

---

## Features

- Switch between **Session** and **Break** periods
- Increment / decrement session & break lengths (1–60 minutes)
- Timer countdown in `mm:ss` format
- Plays an audio beep when a period ends
- Reset functionality
- Styled with Tailwind CSS for responsive UI

---

## Usage

```bash
git clone https://github.com/nfngo/fcc-frontend-25-5-clock.git
cd fcc-frontend-25-5-clock
npm install
npm start
```

Open the app in your browser at the address shown in the terminal (usually http://localhost:5173)

---

## Project Structure

| Path / File            | Purpose                             |
| ---------------------- | ----------------------------------- |
| `src/App.jsx` / `src/` | Main React components & logic       |
| `src/components/`      | Reusable UI / control components    |
| `src/index.css`        | Tailwind CSS & custom styles        |
| `src/assets`           | Audio file                          |
| `public/`              | Static assets (HTML, favicon, etc.) |
