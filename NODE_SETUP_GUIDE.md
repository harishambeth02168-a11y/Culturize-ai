# Node.js + Express Backend Setup Guide

## Quick Start

### 1. Install Node.js
Download and install Node.js from [nodejs.org](https://nodejs.org/):
- Download the LTS version for stability
- Follow the installation instructions for your operating system
- Verify installation: `node --version` and `npm --version`

### 2. Install Dependencies
```bash
cd backend
npm install
```

### 3. Start the Server
```bash
npm start
```
Or for development with auto-reload:
```bash
npm run dev
```

### 4. Test the Server
Open your browser and navigate to:
- **Root endpoint**: http://localhost:5000
  - Should display: `{"message": "Backend is running successfully"}`
- **API endpoints**:
  - http://localhost:5000/countries
  - http://localhost:5000/languages
  - http://localhost:5000/tones

## API Testing

### Using Browser (GET requests)
- http://localhost:5000/countries
- http://localhost:5000/languages
- http://localhost:5000/tones

### Using Postman (POST request)
1. Set method to POST
2. URL: http://localhost:5000/generate-description
3. Headers: Content-Type: application/json
4. Body (raw JSON):
```json
{
  "productName": "Wireless Headphones",
  "features": "30-hour battery, noise cancellation",
  "price": "99.99",
  "country": "US",
  "language": "English",
  "tone": "marketing"
}
```

### Using JavaScript fetch()
```javascript
fetch('http://localhost:5000/generate-description', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    productName: "Wireless Headphones",
    features: "30-hour battery, noise cancellation",
    price: "99.99",
    country: "US",
    language: "English",
    tone: "marketing"
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

## Server Files

### server.js
Main server file with all routes and middleware setup.

### package.json
Contains dependencies and scripts:
- `express`: Web framework
- `cors`: Cross-origin resource sharing
- `nodemon`: Development tool for auto-restart

### test-node-backend.js
Test script to verify the backend logic works correctly.

## Troubleshooting

### Port 5000 already in use
```bash
# Find process using port 5000
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process (replace PID with actual process ID)
kill -9 PID  # macOS/Linux
taskkill /PID PID /F  # Windows
```

### CORS issues
The server includes CORS middleware, but if you encounter issues:
1. Ensure frontend is running on localhost:3000
2. Check browser console for errors
3. Verify server is running on localhost:5000

### Missing dependencies
```bash
npm install
```

### Server won't start
1. Check Node.js version: `node --version` (should be 14+)
2. Check npm version: `npm --version`
3. Verify package.json exists
4. Check for syntax errors in server.js

## Available Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | / | Server status |
| GET | /countries | List supported countries |
| GET | /languages | List supported languages |
| GET | /tones | List supported tones |
| POST | /generate-description | Generate product description |

## Example API Response

```json
{
  "description": "🚀 UNLEASH THE POWER OF WIRELESS HEADPHONES! 🚀 Loaded with 30-hour battery, noise cancellation, this game-changer is yours for just $99.99! LIMITED TIME OFFER - Don't miss out!\n\n*FDA approved where applicable. Results may vary.",
  "success": true
}
```

## Development Tips

1. **Use nodemon for development**: `npm run dev`
2. **Check server logs** for debugging
3. **Test endpoints** with Postman or browser
4. **Verify CORS** is working with frontend
5. **Monitor port usage** to avoid conflicts