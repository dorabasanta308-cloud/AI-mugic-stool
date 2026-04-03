export interface VideoState {
  id: string;
  url: string;
  status: 'idle' | 'uploading' | 'processing' | 'completed' | 'error';
  progress: number;
  transformedUrl?: string;
  musicUrl?: string;
  message?: string;
}

export type TransformationStep = 'Cinematic Color Grading' | 'AI Background Replacement' | 'Atmospheric Audio Sync' | 'Final Polish';
