require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Enable required middlewares
app.use(cors());
app.use(express.json());

// Serve static files from the React app
app.use(express.static(path.join(__dirname, '../frontend')));

// GET "/" route - should display success message or the React app
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// GET /countries - return list of supported countries
app.get('/countries', (req, res) => {
    const countries = [
        'US', 'UK', 'Germany', 'France', 'Japan', 'India', 'Canada', 'Australia'
    ];
    res.json(countries);
});

// GET /languages - return list of supported languages
app.get('/languages', (req, res) => {
    const languages = [
        'English', 'German', 'French', 'Japanese', 'Hindi', 'Spanish'
    ];
    res.json(languages);
});

// GET /tones - return list of supported tones
app.get('/tones', (req, res) => {
    const tones = ['formal', 'casual', 'marketing'];
    res.json(tones);
});

// POST /generate-description - generate culturally adapted product description using Gemini
app.post('/generate-description', async (req, res) => {
    try {
        const { productName, features, price, country, language, tone } = req.body;
        
        // Validate required fields
        if (!productName || !features || !price || !country || !language || !tone) {
            return res.status(400).json({ 
                error: 'Missing required fields: productName, features, price, country, language, tone' 
            });
        }

        // Initialize model
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        // Create prompt
        const prompt = `Generate a product description for ${productName} in ${language} tailored for ${country}. 
        The product has the following features: ${features}. 
        The price is ${price}. 
        Adapt cultural tone to be ${tone}, consider local preferences, marketing style, and include localized currency and culturally relevant messaging. 
        Keep it accurate and appealing. 
        Please provide the description as a clean formatted response.`;

        // Generate content
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({
            description: text,
            language: language,
            country: country,
            tone: tone,
            success: true
        });
        
    } catch (error) {
        console.error('Gemini API Error:', error);
        res.status(500).json({ 
            error: 'Failed to generate description with Gemini AI',
            details: error.message 
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Gemini API Integrated');
    console.log('Available routes:');
    console.log('  GET  /');
    console.log('  GET  /countries');
    console.log('  GET  /languages');
    console.log('  GET  /tones');
    console.log('  POST /generate-description');
});
