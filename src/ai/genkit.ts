import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: 'AIzaSyBSsUCnzC2RGKwaPkomTfn7sYr9rP1VmME',
    }),
  ],
});
