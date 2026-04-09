import os
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables
load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

app = Flask(__name__, static_folder='../frontend')
CORS(app)

# Configure Gemini API
api_key = os.getenv('GEMINI_API_KEY')
genai.configure(api_key=api_key)

def generate_description_gemini(product_name, features, price, country, language, tone):
    """Generate a culturally adapted product description using Gemini API"""
    try:
        # Use the models available in the environment
        model_name = 'gemini-3-flash-preview'
        try:
            model = genai.GenerativeModel(model_name)
            
            prompt = f"Generate a product description for {product_name} in {language} tailored for {country}. " \
                     f"The product has the following features: {features}. " \
                     f"The price is {price}. " \
                     f"Adapt cultural tone to be {tone}, consider local preferences, marketing style, and include localized currency and culturally relevant messaging. " \
                     f"Keep it accurate and appealing. " \
                     f"Please provide the description as a clean formatted response."
            
            response = model.generate_content(prompt)
            if response and response.text:
                return response.text
        except Exception as e:
            print(f"Error with model {model_name}: {str(e)}")
        
        return f"Error: Failed to generate description with {model_name}. Please check your API key and network."
    except Exception as e:
        print(f"Gemini API Overall Error: {str(e)}")
        return f"Product: {product_name}\nFeatures: {features}\nPrice: {price}\nCountry: {country}\nLanguage: {language}\nTone: {tone}"

@app.route('/')
def home():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/generate-description', methods=['POST'])
def generate_description_endpoint():
    try:
        data = request.json
        
        # Validate required fields
        required_fields = ['productName', 'features', 'price', 'country', 'language', 'tone']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        # Generate description using Gemini
        description = generate_description_gemini(
            product_name=data['productName'],
            features=data['features'],
            price=data['price'],
            country=data['country'],
            language=data['language'],
            tone=data['tone']
        )
        
        return jsonify({
            'description': description,
            'success': True
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/countries', methods=['GET'])
def get_countries():
    countries = [
        'US', 'UK', 'Germany', 'France', 'Japan', 'India', 'Canada', 'Australia'
    ]
    return jsonify(countries)

@app.route('/languages', methods=['GET'])
def get_languages():
    languages = [
        'English', 'German', 'French', 'Japanese', 'Hindi', 'Spanish'
    ]
    return jsonify(languages)

@app.route('/tones', methods=['GET'])
def get_tones():
    tones = ['formal', 'casual', 'marketing']
    return jsonify(tones)

@app.route('/<path:path>')
def serve_static(path):
    if os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    app.run(debug=True, port=5000)