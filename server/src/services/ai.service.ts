import { GoogleGenAI } from '@google/genai';
import ApiError from '../utils/api-error.js';
import { JSDOM } from 'jsdom';

class AIService {
  private ai: GoogleGenAI;

  constructor() {
    const apiKey = process.env.AI_API_KEY || process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      throw new Error('AI_API_KEY or GEMINI_API_KEY environment variable is required');
    }

    this.ai = new GoogleGenAI({ apiKey });
  }

  private cleanHtmlContent(htmlContent: string): string {
    try {
      const dom = new JSDOM(htmlContent);
      const document = dom.window.document;
      
      const textContent = document.body.textContent || document.body.innerText || '';
      
      return textContent
        .replace(/\s+/g, ' ')
        .replace(/\n\s*\n/g, '\n') 
        .trim();
    } catch (error) {
      console.warn('Failed to parse HTML content, using original:', error);
      return htmlContent;
    }
  }

  async summarizeContent(content: string): Promise<string> {
    try {
      const cleanContent = this.cleanHtmlContent(content);
      
      const prompt = `Please provide a concise summary of the following content. Focus on the main points and key information. Keep the summary under 200 words:

${cleanContent}`;

      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash-lite',
        contents: prompt,
      });

      if (!response.text) {
        throw new ApiError(500, 'No response generated from AI service');
      }

      return response.text.trim();
    } catch (error: any) {
      if (error.message?.includes('quota')) {
        throw new ApiError(429, 'AI service rate limit exceeded');
      }
      if (error.message?.includes('invalid')) {
        throw new ApiError(400, 'Invalid request to AI service');
      }
      throw new ApiError(500, `AI service error: ${error.message}`);
    }
  }
}

export const aiService = new AIService();
