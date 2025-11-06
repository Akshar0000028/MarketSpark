import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: 'AIzaSyBLk2uzdJsv-vXxa9TArFPUZXcMhdluIX8',
    }),
  ],
});
