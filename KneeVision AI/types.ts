export interface Patient {
  id: string;
  name: string;
  age: number;
  height: string;
  weight: string;
  bloodType: string;
  history: string[];
}

export interface AnalysisResult {
  grade: number;
  diagnosis: string;
  confidence: number;
  probabilities: { label: string; value: number }[];
}

export interface UploadedFile {
  id: string;
  name: string;
  size: string;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
  previewUrl?: string;
  file?: File;
}
