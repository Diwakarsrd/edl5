export interface SimilarityResult {
  score: number;
  feedback: string;
  cosineSimilarity: number;
  euclideanDistance: number;
}

export interface ImageData {
  base64: string;
  mimeType: string;
  previewUrl: string;
}
