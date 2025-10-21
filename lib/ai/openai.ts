import OpenAI from 'openai';
import { Card, TemplateType } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function generatePresentationWithGPT4(
  topic: string,
  template: TemplateType,
  additionalContext?: string
): Promise<Card[]> {
  const prompt = buildPrompt(topic, template, additionalContext);

  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'You are an expert presentation designer. Always respond with valid JSON only.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.8,
  });

  const content = completion.choices[0].message.content;
  if (!content) {
    throw new Error('No content received from GPT-4');
  }

  try {
    const response = JSON.parse(content);
    const cards = response.cards || response;

    return cards.map((card: any, index: number) => ({
      ...card,
      id: `card-${index}`,
      order: index,
    }));
  } catch (error) {
    console.error('Failed to parse GPT-4 response:', error);
    throw new Error('Failed to generate presentation. Please try again.');
  }
}

function buildPrompt(topic: string, template: TemplateType, additionalContext?: string): string {
  const contextString = additionalContext ? `\n\nAdditional context: ${additionalContext}` : '';

  return `Create a compelling ${template} presentation about "${topic}".${contextString}

Generate a presentation with 8-12 cards using the following card types:
- hero: Opening slide with animated entrance (requires: title, subtitle)
- title: Simple title slide (requires: title, subtitle optional)
- content: Bullet points slide (requires: title, points array)
- split: Two-column layout (requires: title, leftContent, rightContent)
- quote: Testimonial or quote (requires: quote, author, role optional)
- stats: Four key metrics (requires: title, stats array with label and value)
- big-number: Single large metric (requires: number, label, description)
- grid: 2x2 features grid (requires: title, items array with title and description)
- timeline: Event timeline (requires: title, events array with year and description)
- comparison: Before/After (requires: title, before object, after object)
- process: Steps with arrows (requires: title, steps array with title and description)
- image: Visual placeholder (requires: title, description, imagePrompt)
- closing: Call to action (requires: title, subtitle, ctaText)

Return a JSON object with a "cards" array. Each card must have:
- type: one of the card types above
- content: object with required fields for that type
- backgroundColor: hex color (use professional colors)
- textColor: hex color (ensure good contrast)

Create a professional, engaging presentation with varied card types. Use the ${template} template style.`;
}
