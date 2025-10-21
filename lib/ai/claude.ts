import Anthropic from '@anthropic-ai/sdk';
import { Card, TemplateType } from '@/types';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export async function generatePresentationWithClaude(
  topic: string,
  template: TemplateType,
  additionalContext?: string
): Promise<Card[]> {
  const prompt = buildPrompt(topic, template, additionalContext);

  const message = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 4096,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== 'text') {
    throw new Error('Unexpected response type from Claude');
  }

  // Parse the JSON response
  const jsonMatch = content.text.match(/```json\n?([\s\S]*?)\n?```/);
  const jsonString = jsonMatch ? jsonMatch[1] : content.text;

  try {
    const cards = JSON.parse(jsonString);
    return cards.map((card: any, index: number) => ({
      ...card,
      id: `card-${index}`,
      order: index,
    }));
  } catch (error) {
    console.error('Failed to parse Claude response:', error);
    throw new Error('Failed to generate presentation. Please try again.');
  }
}

function buildPrompt(topic: string, template: TemplateType, additionalContext?: string): string {
  const contextString = additionalContext ? `\n\nAdditional context: ${additionalContext}` : '';

  return `You are an expert presentation designer. Create a compelling ${template} presentation about "${topic}".${contextString}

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

Return ONLY a JSON array of cards. Each card must have:
- type: one of the card types above
- content: object with required fields for that type
- backgroundColor: hex color (use professional colors)
- textColor: hex color (ensure good contrast)

Example format:
\`\`\`json
[
  {
    "type": "hero",
    "content": {
      "title": "Revolutionary Product Launch",
      "subtitle": "Transforming the Future"
    },
    "backgroundColor": "#6366f1",
    "textColor": "#ffffff"
  },
  {
    "type": "content",
    "content": {
      "title": "Key Features",
      "points": ["Feature 1", "Feature 2", "Feature 3"]
    },
    "backgroundColor": "#8b5cf6",
    "textColor": "#ffffff"
  }
]
\`\`\`

Create a professional, engaging presentation with varied card types. Use the ${template} template style.`;
}
