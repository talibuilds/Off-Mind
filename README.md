# OffMind

**On-device AI text processor — summary, keywords, and flashcards. Runs 100% in your browser. Zero API calls.**

[![License: MIT](https://img.shields.io/badge/License-MIT-white.svg)](LICENSE)
[![OSDHack 2026](https://img.shields.io/badge/OSDHack-2026-black.svg)](https://osdhack.com)
[![Works Offline](https://img.shields.io/badge/Works-Offline-green.svg)](#)

---

## What I Built

OffMind is a web app that lets you paste any text — notes, articles, transcripts — and instantly get an AI-generated summary, extracted keywords, and auto-generated flashcards. The entire AI pipeline runs **locally in your browser** using WebAssembly. After the model downloads once, it works with WiFi completely off. Your data never touches a server.

## Why It Matters

- **Privacy by architecture:** Your notes and personal text never leave your device. No server to breach, no API key to leak.
- **True offline capability:** Works on trains, planes, rural areas, restricted networks. Load once, use forever.
- **Zero cost:** No API subscriptions, no usage limits, no rate-limiting. AI runs on your hardware.

## How It Works

```
Input Text  →  On-Device AI (summarization)  →  Summary
                                              →  Keywords (TF analysis)
                                              →  Flashcards (rule-based)
```

1. **Input:** Paste any text into the input panel
2. **Model Loading:** On first use, the AI model (~90MB) downloads and is cached by the browser
3. **Summarization:** Text is processed through a local DistilBART model running via WASM
4. **Keywords:** Top keywords extracted using term-frequency analysis (pure JavaScript)
5. **Flashcards:** Q&A flashcards auto-generated from the summary using rule-based string logic

## How It Uses On-Device AI

OffMind uses **[Transformers.js](https://github.com/huggingface/transformers.js)** (`@huggingface/transformers`) to run the **`Xenova/distilbart-cnn-6-6`** summarization model directly in the browser.

- Model runs via **WebAssembly (WASM)** — no backend server, no cloud API calls
- After initial download (~90MB), the model is **cached in browser Cache Storage**
- All subsequent uses — even fully offline — load from cache and run inference locally
- **Zero AI API calls are made.** The app includes a real-time network request counter proving this
- The app intercepts `fetch` and `XMLHttpRequest` after model load to count and display network requests — confirming 0 calls during processing

## How to Run It

```bash
git clone https://github.com/your-username/offmind.git
cd offmind
npm install
npm run dev
```

Open **http://localhost:3000**

**Requirements:**
- Node.js 18+
- Modern browser (Chrome, Edge, Firefox, Safari) with WASM support
- Internet for first load only (model download)

### Verify Offline

1. Open the app and process some text (model downloads)
2. Wait for the "Model cached — 100% on-device" badge
3. Turn off WiFi
4. Paste new text and click "Process" — it still works
5. Check "Requests: 0" counter

## Screenshots

> Screenshots will be added after deployment.

## Demo Video

> 🎥 Demo video link: [Will be added before submission]

## Tech Stack

- **Next.js** (App Router) — React framework
- **Transformers.js** (`@huggingface/transformers`) — on-device AI via WASM
- **Xenova/distilbart-cnn-6-6** — DistilBART summarization model
- **Pure CSS** — Custom black & white design system
- **No backend, no database, no auth** — 100% client-side

## License

[MIT](LICENSE) — Mohammad Talib Khan, 2026
