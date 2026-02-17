/**
 * Embeddings Module
 *
 * This module handles converting text into vector embeddings using OpenAI's
 * embedding API. Embeddings are numerical representations of text that capture
 * semantic meaning - similar texts will have similar embedding vectors.
 *
 * WHY EMBEDDINGS?
 * ---------------
 * Traditional keyword search fails when:
 * - User says "payment issues" but messages say "billing problems"
 * - User asks about "deployment" but messages mention "releases"
 *
 * Embeddings solve this by representing meaning, not just words.
 * "payment issues" and "billing problems" will have similar vectors
 * because they mean similar things.
 *
 * HOW IT WORKS:
 * -------------
 * 1. Send text to OpenAI's embedding API
 * 2. Receive a vector of 1536 floating-point numbers
 * 3. Store vector in a vector database
 * 4. Compare vectors using cosine similarity to find similar content
 *
 * EXAMPLE:
 * --------
 * Text: "The deployment failed due to memory issues"
 * Vector: [0.023, -0.041, 0.087, ..., 0.012] (1536 dimensions)
 *
 * Similar text: "The release crashed because of RAM problems"
 * Vector: [0.025, -0.039, 0.085, ..., 0.014] (very close to above!)
 */
/**
 * Create an embedding for a single text string.
 *
 * @param text - The text to embed
 * @returns A vector of floating-point numbers representing the text
 *
 * @example
 * const embedding = await createEmbedding("What is the deployment process?");
 * console.log(embedding.length); // 1536
 */
export declare function createEmbedding(text: string): Promise<number[]>;
/**
 * Create embeddings for multiple texts in a batch.
 * More efficient than calling createEmbedding() multiple times.
 *
 * WHY BATCH?
 * ----------
 * - Reduces API calls (cost and latency)
 * - OpenAI processes batches more efficiently
 * - Better for indexing large amounts of content
 *
 * @param texts - Array of texts to embed
 * @returns Array of embeddings in the same order as inputs
 *
 * @example
 * const embeddings = await createEmbeddings([
 *   "First message",
 *   "Second message",
 *   "Third message"
 * ]);
 * // embeddings[0] corresponds to "First message", etc.
 */
export declare function createEmbeddings(texts: string[]): Promise<number[][]>;
/**
 * Calculate cosine similarity between two vectors.
 *
 * WHAT IS COSINE SIMILARITY?
 * --------------------------
 * A measure of how similar two vectors are, ranging from -1 to 1:
 * - 1.0 = Identical meaning
 * - 0.0 = Completely unrelated
 * - -1.0 = Opposite meaning (rare with text embeddings)
 *
 * For text embeddings, scores typically range from 0.3 to 0.95:
 * - > 0.85 = Very similar content
 * - 0.70-0.85 = Related content
 * - < 0.70 = Probably different topics
 *
 * @param a - First embedding vector
 * @param b - Second embedding vector
 * @returns Similarity score between -1 and 1
 */
export declare function cosineSimilarity(a: number[], b: number[]): number;
/**
 * Prepare text for embedding by cleaning and normalizing.
 *
 * WHY PREPROCESSING?
 * ------------------
 * - Remove noise that doesn't add meaning
 * - Normalize format for consistent embeddings
 * - Improve retrieval quality
 *
 * @param text - Raw text from Slack message
 * @returns Cleaned text ready for embedding
 */
export declare function preprocessText(text: string): string;
/**
 * Get embedding model information.
 * Useful for debugging and monitoring.
 */
export declare function getEmbeddingConfig(): {
    model: string;
    dimensions: number;
    maxBatchSize: number;
};
//# sourceMappingURL=embeddings.d.ts.map