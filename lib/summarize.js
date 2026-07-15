/**
 * summarize.js — Transformers.js pipeline wrapper
 * 
 * Uses @huggingface/transformers (successor to @xenova/transformers)
 * to run Xenova/distilbart-cnn-6-6 summarization model client-side
 * via WASM. The model is cached by the browser after first download.
 */

let pipelineInstance = null;
let isLoading = false;
let loadError = null;

/**
 * Initialize and cache the summarization pipeline.
 * @param {function} onProgress - Callback for model download progress.
 * @returns {Promise<object>} The summarization pipeline instance.
 */
export async function loadSummarizer(onProgress) {
  if (pipelineInstance) return pipelineInstance;
  if (isLoading) {
    return new Promise((resolve, reject) => {
      const interval = setInterval(() => {
        if (pipelineInstance) {
          clearInterval(interval);
          resolve(pipelineInstance);
        }
        if (loadError) {
          clearInterval(interval);
          reject(loadError);
        }
      }, 200);
    });
  }

  isLoading = true;
  loadError = null;

  try {
    const { pipeline, env } = await import('@huggingface/transformers');

    // Disable local model check — always use remote/cached
    env.allowLocalModels = false;

    pipelineInstance = await pipeline(
      'summarization',
      'Xenova/distilbart-cnn-6-6',
      {
        dtype: 'fp32',
        progress_callback: (data) => {
          if (!onProgress) return;
          if (data.status === 'progress' && data.progress !== undefined) {
            onProgress({
              file: data.file || '',
              progress: data.progress,
              loaded: data.loaded,
              total: data.total,
            });
          }
          if (data.status === 'done' || data.status === 'ready') {
            onProgress({ file: data.file || '', progress: 100, done: true });
          }
        },
      }
    );

    isLoading = false;
    return pipelineInstance;
  } catch (error) {
    loadError = error;
    isLoading = false;
    console.error('Model load error:', error);
    throw error;
  }
}

/**
 * Run summarization on the given text.
 * @param {string} text - The input text to summarize.
 * @returns {Promise<string>} The generated summary.
 */
export async function summarizeText(text) {
  if (!pipelineInstance) {
    throw new Error('Model not loaded. Call loadSummarizer() first.');
  }

  // Truncate to ~2048 tokens worth of text (roughly 4 chars per token)
  const truncated = text.slice(0, 8192);

  const result = await pipelineInstance(truncated, {
    max_new_tokens: 300,
    min_length: 5,
    do_sample: false,
    repetition_penalty: 1.15,
    no_repeat_ngram_size: 3,
  });

  return result[0].summary_text;
}
