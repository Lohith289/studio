import { config } from 'dotenv';
config();

import '@/ai/flows/generate-starting-locations.ts';
import '@/ai/flows/ai-suggestion-summarization.ts';
import '@/ai/flows/chatbot-flow.ts';
