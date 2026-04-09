# Multilingual Cultural Product Description Generator

An AI-powered web application that generates multilingual product descriptions optimized for different cultural contexts.

## Features

- **Translation**: Convert product descriptions into selected languages
- **Localization**: Adapt currency, units, and formatting based on country
- **Cultural Adaptation**: Adjust tone, style, and messaging based on local preferences and cultural nuances
- **Regulatory Awareness**: Add basic placeholders for legal or compliance-related text
- **Multiple Country Comparison**: Compare how the same product is described across different countries

## Tech Stack

- **Frontend**: React.js with modern CSS styling
- **Backend**: Node.js + Express with Google Generative AI (Gemini)
- **AI Logic**: Google Gemini API for culturally-aware product descriptions

## Installation & Setup

### 1. Get Google Gemini API Key
- Go to [Google AI Studio](https://aistudio.google.com/)
- Create a new API key
- Save it for the `.env` file

### 2. Backend Setup
- Navigate to `backend` directory: `cd backend`
- Install dependencies: `npm install`
- Create `.env` file:
  ```
  GEMINI_API_KEY=your_actual_api_key_here
  PORT=5000
  ```
- Run the backend: `npm start` or `npm run dev` (if using nodemon)

### 3. Frontend Setup
- Navigate to `frontend` directory: `cd frontend`
- Install dependencies: `npm install`
- Run the frontend: `npm start`

The frontend will run on `http://localhost:3000` and proxy requests to the backend on `http://localhost:5000`.

## API Documentation

### POST /generate-description
Generates a culturally-aware product description using Gemini API.

**Request Body:**
```json
{
  "productName": "Wireless Bluetooth Headphones",
  "features": "30-hour battery life, active noise cancellation, waterproof",
  "price": "149.99",
  "country": "Germany",
  "language": "German",
  "tone": "marketing"
}
```

**Response:**
```json
    {
      "description": "🌟 Entdecken Sie die neuen Wireless Bluetooth Kopfhörer... (Gemini-generated text)",
      "language": "German",
      "country": "Germany",
      "tone": "marketing",
      "success": true
    }
    ```

   The backend will start on `http://localhost:5000`

### Frontend Setup (Standalone HTML) - RECOMMENDED

The simplest way to run the frontend without needing npm:

1. **Open `frontend/index.html`** directly in your browser
2. The frontend will automatically connect to the backend at `http://localhost:5000`

### Frontend Setup (React) - ALTERNATIVE

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The frontend will start on `http://localhost:3000`

## Usage

1. **Start both servers:**
   - Backend: `python app.py` (runs on port 5000)
   - Frontend: `npm start` (runs on port 3000)

2. **Open your browser** and navigate to `http://localhost:3000`

3. **Fill in the product details:**
   - Product Name
   - Key Features
   - Price
   - Target Country
   - Language
   - Tone (Formal, Casual, Marketing)

4. **Generate description** or **Compare countries** to see culturally adapted descriptions

## API Endpoints

### POST /generate-description
Generate a culturally adapted product description.

**Request Body:**
```json
{
  "productName": "Wireless Bluetooth Headphones",
  "features": "30-hour battery life, noise cancellation, waterproof",
  "price": "99.99",
  "country": "US",
  "language": "English",
  "tone": "formal"
}
```

**Response:**
```json
{
  "description": "Introducing the Wireless Bluetooth Headphones, a premium product featuring 30-hour battery life, noise cancellation, waterproof. Available at $99.99 (USD). Engineered with precision and quality for discerning customers.\n\n*FDA approved where applicable. Results may vary.",
  "success": true
}
```

### GET /countries
Get list of supported countries.

### GET /languages
Get list of supported languages.

### GET /tones
Get list of supported tones.

## Cultural Adaptation Examples

### United States (Marketing Tone)
```
🚀 UNLEASH THE POWER OF WIRELESS BLUETOOTH HEADPHONES! 🚀
Loaded with 30-hour battery life, noise cancellation, waterproof, this game-changer is yours for just $99.99!
LIMITED TIME OFFER - Don't miss out!
```

### Japan (Formal Tone)
```
✨ Wireless Bluetooth Headphones - 最高品質の製品 ✨
30-hour battery life, noise cancellation, waterproofを搭載し、¥99.99でご提供。
信頼と品質の選択です。

*PSE認証取得。日本規格に準拠。
```

### Germany (Formal Tone)
```
🌟 Wireless Bluetooth Headphones - Premium Qualität 🌟
Mit 30-hour battery life, noise cancellation, waterproof ausgestattet, erhältlich für €99.99.
Entdecken Sie den deutschen Qualitätsstandard.

*CE marked. Conforms to European standards.
```

## Features

### ✅ Core Features
- [x] Product input form with validation
- [x] Country and language selection
- [x] Tone selection (formal, casual, marketing)
- [x] Generate button with loading state
- [x] Output display with copy functionality
- [x] Multiple country comparison view
- [x] Responsive design for mobile devices

### 🎯 Cultural Adaptation
- [x] Currency localization (USD, EUR, JPY, INR, etc.)
- [x] Language-specific messaging
- [x] Cultural tone adaptation
- [x] Regulatory text placeholders
- [x] Country-specific marketing styles

## Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## Development

### Adding New Countries
1. Add country to the `currency_map` in `backend/app.py`
2. Add currency symbol and code
3. Add regulatory text if needed

### Adding New Languages
1. Add language to the `language_map` in `backend/app.py`
2. Add language-specific description templates
3. Update frontend language dropdown

### Adding New Tones
1. Add tone to the `tones` list in `backend/app.py`
2. Implement tone-specific logic
3. Update frontend tone dropdown

## Troubleshooting

### Backend Issues
- Ensure Python 3.6+ is installed
- Check that virtual environment is activated
- Verify Flask and CORS are installed

### Frontend Issues
- Ensure Node.js 14+ is installed
- Check that all dependencies are installed
- Verify CORS is properly configured

### CORS Issues
The backend includes CORS configuration, but if you encounter issues:
1. Check that frontend is running on `localhost:3000`
2. Verify backend is running on `localhost:5000`
3. Check browser console for CORS errors

## License

This project is open source and available under the MIT License.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Future Enhancements

- [ ] Integration with real AI APIs (OpenAI, Google Translate)
- [ ] Template-based generation system
- [ ] User account and history tracking
- [ ] Advanced cultural preference settings
- [ ] Bulk product description generation
- [ ] Export functionality (PDF, DOCX)
- [ ] A/B testing for different descriptions