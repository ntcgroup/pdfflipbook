const { OpenAI } = require('openai');

class AIAnalyzer {
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async generateDescription(pdfText, metadata) {
    try {
      if (!process.env.OPENAI_API_KEY) {
        return 'Professional book content transformed into an interactive flipbook experience.';
      }

      const prompt = `Based on the following PDF content, generate a compelling and professional description (2-3 sentences) for a book cover:

PDF Title: ${metadata?.title || 'Unknown'}
Content Sample: ${pdfText.substring(0, 500)}...

Generate a professional description:`;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 150,
        temperature: 0.7,
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.warn('AI analysis failed, using fallback:', error.message);
      return 'Professional book content transformed into an interactive flipbook experience.';
    }
  }

  async generateTitle(pdfText) {
    try {
      if (!process.env.OPENAI_API_KEY) {
        return 'My Flipbook';
      }

      const prompt = `Generate a catchy, professional book title (max 5 words) from this content:
${pdfText.substring(0, 300)}...

Title:`;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 50,
      });

      return response.choices[0].message.content.trim();
    } catch (error) {
      console.warn('Title generation failed, using fallback:', error.message);
      return 'My Flipbook';
    }
  }

  async generateMetaDescription(pdfText) {
    try {
      if (!process.env.OPENAI_API_KEY) {
        return 'Interactive flipbook created from PDF documents';
      }

      const response = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: `Summarize this content in one sentence: ${pdfText.substring(0, 200)}`,
          },
        ],
        max_tokens: 60,
      });

      return response.choices[0].message.content.trim();
    } catch (error) {
      console.warn('Meta description generation failed:', error.message);
      return 'Interactive flipbook created from PDF documents';
    }
  }
}

module.exports = new AIAnalyzer();