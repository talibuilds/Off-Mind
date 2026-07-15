# 🔲 OffMind

> **On-device AI text processor — summary, keywords, and flashcards. Runs 100% in your browser. Zero API calls.**

[![License: MIT](https://img.shields.io/badge/License-MIT-white.svg?style=for-the-badge)](LICENSE)
[![OSDHack 2026](https://img.shields.io/badge/OSDHack-2026-black.svg?style=for-the-badge)](https://osdhack.com)
[![Works Offline](https://img.shields.io/badge/Status-Fully_Offline-4ade80.svg?style=for-the-badge)](#)

---

## 🚀 What I Built

**OffMind** is a web app that lets you paste any text — notes, articles, transcripts — and instantly get an AI-generated summary, extracted keywords, and auto-generated interactive flashcards. 

The entire AI pipeline runs **locally in your browser** using WebAssembly. After the model downloads once, it works with WiFi completely off. Your data never touches a server.

## 🛡️ Why It Matters

- **Privacy by architecture:** Your notes and personal text never leave your device. No server to breach, no API key to leak.
- **True offline capability:** Works on trains, planes, rural areas, restricted networks. Load once, use forever.
- **Zero cost:** No API subscriptions, no usage limits, no rate-limiting. AI runs on your hardware.

---

## 📸 Screenshots

| Dashboard View | Processing State |
|:---:|:---:|
| <img src="/public/image.png" alt="OffMind Dashboard" width="400"/> | <img src="/public/image copy.png" alt="OffMind Processing" width="400"/> |

---

## 🧠 System Architecture

OffMind processes text in three isolated pipelines, running entirely inside the client's browser environment.

```mermaid
graph TD
    A[User Input] --> B{Client Browser}
    
    subgraph "On-Device Processing (No Internet)"
        B -->|WebAssembly| C["@huggingface/transformers"]
        B -->|Term Frequency| D[Keyword Extractor]
        
        C -->|distilbart-cnn-6-6| E[AI Summary]
        
        E --> F[Flashcard Generator]
        E --> G[Bullet Points]
        D --> H[Keyword Pills]
        
        F --> I[Interactive Flashcards]
    end
    
    E -.->|Cache Storage| C
```

1. **Model Loading:** On first use, the AI model (~90MB) downloads and is cached by the browser.
2. **Summarization:** Text is processed through a local DistilBART model running via WASM.
3. **Keywords:** Top keywords extracted using term-frequency analysis (pure JavaScript).
4. **Flashcards:** Q&A flashcards auto-generated from the summary using advanced regex strategies.

## 💻 How to Run It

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

### Verify Offline Mode

1. Open the app and process some text (model downloads).
2. Wait for the "Model cached — 100% on-device" badge.
3. Turn off your computer's WiFi.
4. Paste new text and click "Process" — it will still work flawlessly.
5. Check the "Requests: 0" counter at the bottom of the page.

## 🛠️ Tech Stack

- **Next.js** (App Router) — React framework
- **Transformers.js** (`@huggingface/transformers`) — on-device AI via WASM
- **Xenova/distilbart-cnn-6-6** — DistilBART summarization model
- **Pure CSS** — Custom ultra-premium black & white design system
- **No backend, no database, no auth** — 100% client-side

## 📝 License

[MIT](LICENSE) — Mohammad Talib Khan, 2026
