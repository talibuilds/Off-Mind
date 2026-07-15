import "./globals.css";

export const metadata = {
  title: "OffMind — On-Device AI Text Processor",
  description:
    "Paste any text and instantly get a summary, keywords, and flashcards — powered by on-device AI. Zero network calls. Works offline.",
  keywords: [
    "offline AI",
    "text summarization",
    "flashcards",
    "on-device AI",
    "Transformers.js",
    "privacy",
  ],
  authors: [{ name: "Mohammad Talib Khan" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
