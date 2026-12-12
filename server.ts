import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json({ limit: '50mb' }));

const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to get Gemini client
function getAI() {
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
}

// 1. Optimize Listing endpoint
app.post('/api/optimize-listing', async (req, res) => {
  try {
    const { title, description, category, price } = req.body;
    const client = getAI();

    const prompt = `You are an elite Shopify e-commerce conversion rate expert and SEO specialist for electronics & gadgets stores.
Analyze the following product and generate a high-converting, SEO-optimized Shopify listing.

Current Product Title: "${title}"
Current Description: "${description}"
Category: "${category || 'Electronics'}"
Price: "$${price || '0.00'}"

Return ONLY a valid JSON object (no markdown formatting around it like \`\`\`json) with these exact keys:
{
  "seoTitle": "Optimized, keyword-rich title under 60 characters",
  "metaDescription": "Compelling meta description with clear CTA under 155 chars",
  "bulletPoints": ["Benefit-driven bullet 1", "Benefit-driven bullet 2", "Benefit-driven bullet 3", "Benefit-driven bullet 4"],
  "htmlDescription": "Rich, persuasive HTML description with headings, feature highlights, and trust badges",
  "suggestedTags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "conversionTips": ["Tip 1 for higher conversion", "Tip 2 for higher AOV"]
}`;

    const response = await client.models.generateContent({
      model: 'models/gemini-3.5-flash-lite',
      contents: prompt,
    });

    const text = response.text || '{}';
    // Clean potential markdown blocks
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const jsonResult = JSON.parse(cleanedText);
    res.json(jsonResult);
  } catch (err: any) {
    console.error('Error in optimize-listing:', err);
    res.status(500).json({ error: err.message || 'Failed to optimize listing' });
  }
});

// 2. Generate Marketing Campaign endpoint
app.post('/api/generate-campaign', async (req, res) => {
  try {
    const { campaignType, goal, targetAudience, budget, products } = req.body;
    const client = getAI();

    const prompt = `You are a top-tier Shopify growth marketer. Create a comprehensive marketing campaign for an electronics store.
Campaign Type: ${campaignType} (e.g. Flash Sale, Email Blast, TikTok Ad, Meta Retargeting)
Goal: ${goal}
Target Audience: ${targetAudience || 'Tech enthusiasts & gadget lovers'}
Budget Level: ${budget || 'Medium'}
Featured Products: ${JSON.stringify(products || [])}

Return ONLY a valid JSON object with these exact keys:
{
  "campaignName": "Catchy Campaign Title",
  "strategySummary": "Overview of why this campaign works and expected ROI",
  "adCopy": "High-converting ad copy with hooks and emojis",
  "emailSubjectLines": ["Subject 1", "Subject 2", "Subject 3"],
  "emailBody": "Compelling email template in HTML/Markdown",
  "discountOffer": "e.g., 15% OFF + Free Express Shipping",
  "actionSteps": ["Step 1", "Step 2", "Step 3"]
}`;

    const response = await client.models.generateContent({
      model: 'models/gemini-3.5-flash-lite',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const text = response.text || '{}';
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    res.json(JSON.parse(cleanedText));
  } catch (err: any) {
    console.error('Error generating campaign:', err);
    res.status(500).json({ error: err.message || 'Failed to generate campaign' });
  }
});

// 3. UX & Checkout Flow Auditor endpoint
app.post('/api/audit-ux', async (req, res) => {
  try {
    const { storeName, conversionRate, averageOrderValue, notes } = req.body;
    const client = getAI();

    const prompt = `You are a world-class Shopify UX/UI auditor and conversion rate optimization (CRO) consultant.
Store Name: ${storeName || 'TechPulse Gadgets'}
Current Conversion Rate: ${conversionRate || '1.8'}%
Average Order Value: $${averageOrderValue || '85'}
Store Notes / Observations: ${notes || 'Looking to improve mobile checkout speed and trust badges.'}

Return ONLY a valid JSON object with these exact keys:
{
  "overallScore": 84,
  "summary": "Short executive summary of store UX health",
  "strengths": ["Strength 1", "Strength 2"],
  "criticalIssues": ["Issue 1", "Issue 2"],
  "recommendations": [
    {"area": "Homepage", "advice": "...", "priority": "High"},
    {"area": "Product Page", "advice": "...", "priority": "High"},
    {"area": "Checkout Flow", "advice": "...", "priority": "Critical"}
  ],
  "uniformCssSnippet": "/* Uniform Brand CSS for seamless branding */\\n:root {\\n  --primary-color: #0f172a;\\n  --accent-color: #3b82f6;\\n  --radius: 12px;\\n}\\n/* Add your custom polished CSS rules here */"
}`;

    const response = await client.models.generateContent({
      model: 'models/gemini-3.5-flash-lite',
      contents: prompt,
    });

    const text = response.text || '{}';
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    res.json(JSON.parse(cleanedText));
  } catch (err: any) {
    console.error('Error in audit-ux:', err);
    res.status(500).json({ error: err.message || 'Failed to audit UX' });
  }
});

// 4. Competitor Pricing Tracker endpoint with Google Search Grounding
app.post('/api/competitor-price', async (req, res) => {
  try {
    const { productName, ourPrice } = req.body;
    const client = getAI();

    const prompt = `Search the web for current market pricing of "${productName}" across major electronics retailers (like Amazon, Best Buy, or specialized tech stores).
Our current price is $${ourPrice}.
Provide a JSON response with market intelligence.

Return ONLY valid JSON with these keys:
{
  "productName": "${productName}",
  "averageMarketPrice": 79.99,
  "lowestCompetitorPrice": 74.99,
  "highestCompetitorPrice": 89.99,
  "competitors": [
    {"name": "Amazon", "price": 74.99, "shipping": "Free"},
    {"name": "Best Buy", "price": 79.99, "shipping": "Free"},
    {"name": "TechMart", "price": 84.99, "shipping": "$4.99"}
  ],
  "pricingRecommendation": "Strategic recommendation whether to lower, keep, or raise price based on margins and competition",
  "sources": ["Amazon", "Best Buy"]
}`;

    const response = await client.models.generateContent({
      model: 'models/gemini-3.5-flash-lite',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const text = response.text || '{}';
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    res.json(JSON.parse(cleanedText));
  } catch (err: any) {
    console.error('Error in competitor-price:', err);
    res.status(500).json({ error: err.message || 'Failed to track competitor price' });
  }
});

// 5. Document & File Analysis endpoint (supporting PDF/Word/Excel text/data)
app.post('/api/analyze-file', async (req, res) => {
  try {
    const { fileContent, fileType, fileName } = req.body;
    const client = getAI();

    const prompt = `Analyze this uploaded file (${fileName || 'document'}) for a Shopify electronics store owner.
File type: ${fileType || 'text/data'}
Content:
${fileContent}

Return ONLY a valid JSON object with these exact keys:
{
  "documentTitle": "Summary Title",
  "executiveSummary": "Key takeaways and actionable insights for store inventory or sales",
  "keyMetrics": [{"label": "Metric 1", "value": "..."}, {"label": "Metric 2", "value": "..."}],
  "actionableRecommendations": ["Action 1", "Action 2", "Action 3"]
}`;

    const response = await client.models.generateContent({
      model: 'models/gemini-3.5-flash-lite',
      contents: prompt,
    });

    const text = response.text || '{}';
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    res.json(JSON.parse(cleanedText));
  } catch (err: any) {
    console.error('Error analyzing file:', err);
    res.status(500).json({ error: err.message || 'Failed to analyze file' });
  }
});

// 6. AI Agent Chat endpoint
app.post('/api/ai-chat', async (req, res) => {
  try {
    const { message, history, contextData } = req.body;
    const client = getAI();

    const systemInstruction = `You are Shopify AI Master, an expert AI agent and chief operating officer for Shopify store owners specializing in electronics and gadgets. You help optimize listings, analyze multi-channel sales (Shopify Store, TikTok Shop, Amazon, POS), manage inventory, suggest pricing, and boost conversions. Be concise, professional, and actionable.`;

    const chatHistory = (history || []).map((h: any) => ({
      role: h.role,
      parts: [{ text: h.text }]
    }));

    const chat = client.chats.create({
      model: 'models/gemini-3.5-flash-lite',
      history: chatHistory,
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }]
      }
    });

    const result = await chat.sendMessage({ message });
    res.json({ reply: result.text });
  } catch (err: any) {
    console.error('Error in ai-chat:', err);
    res.status(500).json({ error: err.message || 'Failed to get chat response' });
  }
});

// 7. Dropshipping & Market Trends Intelligence endpoint with Google Search Grounding
app.post('/api/dropshipping-trends', async (req, res) => {
  try {
    const { niche } = req.body;
    const client = getAI();

    const prompt = `Provide an exhaustive, expert market intelligence report on modern dropshipping and e-commerce trends specifically for Shopify stores in the "${niche || 'Electronics and Gadgets'}" category.
Use Google Search grounding to incorporate current market dynamics.

Return ONLY a valid JSON object with these exact keys:
{
  "marketOverview": "Comprehensive overview of current electronic dropshipping market dynamics and consumer demand",
  "whatWorks": [
    {"title": "Winning Strategy 1", "description": "..."},
    {"title": "Winning Strategy 2", "description": "..."},
    {"title": "Winning Strategy 3", "description": "..."}
  ],
  "whatDoesNotWork": [
    {"title": "Dead/Risky Tactic 1", "description": "..."},
    {"title": "Dead/Risky Tactic 2", "description": "..."}
  ],
  "topWinningProducts": [
    {"product": "Smart Ring Health Tracker", "margin": "72%", "trend": "Exploding on TikTok"},
    {"product": "MagSafe Modular Charging Power Bank", "margin": "65%", "trend": "Steady high demand"},
    {"product": "Mini Pocket Thermal Printer", "margin": "68%", "trend": "Viral gift item"}
  ],
  "supplierVettingTips": [
    "Tip 1 for reliable fulfillment and 5-7 day shipping",
    "Tip 2 for custom branding & packaging"
  ]
}`;

    const response = await client.models.generateContent({
      model: 'models/gemini-3.5-flash-lite',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const text = response.text || '{}';
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    res.json(JSON.parse(cleanedText));
  } catch (err: any) {
    console.error('Error in dropshipping-trends:', err);
    res.status(500).json({ error: err.message || 'Failed to fetch dropshipping trends' });
  }
});

// Setup Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Shopify AI Master server running on http://localhost:${port}`);
  });
}

startServer();
