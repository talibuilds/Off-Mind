/**
 * textUtils.js — Pure JS keyword extraction + flashcard generation
 * 
 * No AI models used here — just term frequency analysis
 * and simple string logic for flashcard creation.
 */

// Common English stopwords to filter out
const STOPWORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
  'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been',
  'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
  'could', 'should', 'may', 'might', 'shall', 'can', 'need', 'must',
  'it', 'its', 'i', 'me', 'my', 'we', 'us', 'our', 'you', 'your',
  'he', 'him', 'his', 'she', 'her', 'they', 'them', 'their', 'this',
  'that', 'these', 'those', 'what', 'which', 'who', 'whom', 'when',
  'where', 'how', 'why', 'if', 'then', 'else', 'so', 'not', 'no',
  'nor', 'too', 'very', 'just', 'also', 'about', 'up', 'out', 'into',
  'over', 'after', 'before', 'between', 'under', 'above', 'such',
  'each', 'every', 'all', 'both', 'few', 'more', 'most', 'other',
  'some', 'any', 'only', 'own', 'same', 'than', 'while', 'because',
  'through', 'during', 'until', 'against', 'among', 'within', 'without',
  'being', 'having', 'doing', 'going', 'here', 'there', 'many', 'much',
  'still', 'even', 'well', 'back', 'new', 'now', 'way', 'part', 'take',
  'get', 'make', 'like', 'time', 'one', 'two', 'said', 'use', 'used',
  'say', 'says', 'since', 'however', 'although', 'though',
]);

/**
 * Extract top keywords from text using term frequency.
 * @param {string} text - The input text to analyze.
 * @param {number} maxKeywords - Maximum number of keywords to return.
 * @returns {string[]} Array of top keywords.
 */
export function extractKeywords(text, maxKeywords = 7) {
  if (!text || text.trim().length === 0) return [];

  // Clean and tokenize
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, ' ')
    .split(/\s+/)
    .filter((word) => {
      return (
        word.length > 2 &&
        !STOPWORDS.has(word) &&
        !/^\d+$/.test(word)
      );
    });

  // Count frequencies
  const freq = {};
  for (const word of words) {
    freq[word] = (freq[word] || 0) + 1;
  }

  // Sort by frequency descending, then by word length (prefer longer/more specific words)
  const sorted = Object.entries(freq)
    .sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return b[0].length - a[0].length;
    })
    .slice(0, maxKeywords)
    .map(([word]) => word);

  // Capitalize first letter
  return sorted.map((w) => w.charAt(0).toUpperCase() + w.slice(1));
}

/**
 * Generate simple flashcards from a summary.
 * Uses rule-based string logic — no AI model.
 * @param {string} summary - The AI-generated summary.
 * @returns {Array<{question: string, answer: string}>} Flashcard objects.
 */
export function generateFlashcards(summary) {
  if (!summary || summary.trim().length === 0) return [];

  // Split summary into sentences
  const sentences = summary
    .replace(/([.!?])\s+/g, '$1|')
    .split('|')
    .map((s) => s.trim())
    .filter((s) => s.length > 20);

  if (sentences.length === 0) return [];

  const flashcards = [];
  const maxCards = 8; // Increased flashcards count

  for (let i = 0; i < Math.min(sentences.length, maxCards); i++) {
    const sentence = sentences[i];
    
    // Strategy 1: "is/are" definition
    const isMatch = sentence.match(/^(.+?)\s+(?:is|are)\s+(.+)$/i);
    if (isMatch && isMatch[1].length > 3 && isMatch[1].length < 40) {
      flashcards.push({
        question: `What ${isMatch[1].trim().toLowerCase().startsWith('the') ? '' : 'is '}${isMatch[1].trim()}?`,
        answer: sentence,
      });
      continue;
    }

    // Strategy 2: "can/will" capability
    const canMatch = sentence.match(/^(.+?)\s+(?:can|will)\s+(.+)$/i);
    if (canMatch && canMatch[1].length > 3 && canMatch[1].length < 40) {
      flashcards.push({
        question: `What can ${canMatch[1].trim()} do?`,
        answer: sentence,
      });
      continue;
    }

    // Strategy 3: Fill in the blank
    const words = sentence.split(' ');
    if (words.length > 8) {
      // Pick a random noun/important word to blank out (simplified to a mid-sentence word > 5 chars)
      const targetIdx = words.findIndex((w, idx) => idx > 2 && idx < words.length - 2 && w.length > 5);
      if (targetIdx !== -1) {
        const targetWord = words[targetIdx];
        const questionStr = sentence.replace(targetWord, '______');
        flashcards.push({
          question: `Fill in the blank:\n"${questionStr}"`,
          answer: targetWord.replace(/[.,!?]/g, ''),
        });
        continue;
      }
    }

    // Strategy 4: Generic key-point
    flashcards.push({
      question: `Key Concept ${i + 1}: What is a major takeaway from this section?`,
      answer: sentence,
    });
  }

  // Ensure at least one card if we have content
  if (flashcards.length === 0 && sentences.length > 0) {
    flashcards.push({
      question: 'What is the primary main idea?',
      answer: sentences[0],
    });
  }

  return flashcards;
}

/**
 * Format summary into bullet points.
 */
export function formatSummaryBullets(summary) {
  if (!summary) return [];
  return summary
    .replace(/([.!?])\s+/g, '$1|')
    .split('|')
    .map((s) => s.trim())
    .filter((s) => s.length > 15);
}
