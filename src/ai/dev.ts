'use server';
import { config } from 'dotenv';
config();

import './flows/generate-marketing-ideas';
import './flows/generate-caption';
import './flows/generate-campaign-plan';
import './flows/generate-ad-copy';
import './flows/generate-agent';
import './flows/chat-with-agent';
