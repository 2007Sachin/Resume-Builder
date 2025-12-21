'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function rewriteBullet(currentText: string, jobKeywords: string[] = []) {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error('Missing GEMINI_API_KEY environment variable');
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
    You are an expert Resume Writer. Your task is to rewrite the following bullet point to be more impactful, using active verbs and incorporating specific keywords if provided.
    
    Original Text: 
    "${currentText}"
    
    Keywords to Target: 
    ${jobKeywords.length > 0 ? jobKeywords.join(', ') : 'General professional impact'}
    
    Constraints:
    1. Do not hallucinate facts.
    2. Keep it concise (under 200 characters).
    3. Use numbers and metrics if the original text implies them.
    4. Return ONLY the rewritten text. No quotes, no explanations, no markdown.
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up any accidental quotes or extra whitespace
        return text.trim().replace(/^"|"$/g, '');
    } catch (error) {
        console.error('Error rewriting bullet:', error);
        throw new Error('Failed to rewrite bullet point');
    }
}
