#!/usr/bin/env python3
"""
Test script to verify the cultural adaptation logic works correctly
"""

def generate_description(product_name, features, price, currency, country, language, tone):
    """Generate a culturally adapted product description"""
    
    # Currency mapping
    currency_map = {
        'US': {'symbol': '$', 'code': 'USD'},
        'UK': {'symbol': '£', 'code': 'GBP'},
        'Germany': {'symbol': '€', 'code': 'EUR'},
        'France': {'symbol': '€', 'code': 'EUR'},
        'Japan': {'symbol': '¥', 'code': 'JPY'},
        'India': {'symbol': '₹', 'code': 'INR'},
        'Canada': {'symbol': 'C$', 'code': 'CAD'},
        'Australia': {'symbol': 'A$', 'code': 'AUD'}
    }
    
    # Language mapping
    language_map = {
        'English': 'en',
        'German': 'de', 
        'French': 'fr',
        'Japanese': 'ja',
        'Hindi': 'hi',
        'Spanish': 'es'
    }
    
    # Get currency info
    currency_info = currency_map.get(country, {'symbol': '$', 'code': 'USD'})
    
    # Get language code
    lang_code = language_map.get(language, 'en')
    
    # Generate description based on tone and culture
    if tone == 'formal':
        if country in ['Germany', 'Japan']:
            description = f"Introducing the {product_name}, a premium product featuring {features}. " \
                         f"Available at {currency_info['symbol']}{price} ({currency_info['code']}). " \
                         f"Engineered with precision and quality for discerning customers."
        else:
            description = f"Presenting the {product_name}, an exceptional product with {features}. " \
                         f"Priced at {currency_info['symbol']}{price} ({currency_info['code']}). " \
                         f"Designed to meet the highest standards of quality and performance."
    
    elif tone == 'casual':
        if country in ['US', 'Canada', 'Australia']:
            description = f"Check out the {product_name}! It's got {features} and only costs {currency_info['symbol']}{price}. " \
                         f"Pretty sweet deal, right?"
        else:
            description = f"Discover the {product_name} with {features}. " \
                         f"Only {currency_info['symbol']}{price} ({currency_info['code']}). " \
                         f"A great choice for modern consumers."
    
    else:  # marketing tone
        if country in ['US', 'UK']:
            description = f"🚀 UNLEASH THE POWER OF {product_name.upper()}! 🚀 " \
                         f"Loaded with {features}, this game-changer is yours for just {currency_info['symbol']}{price}! " \
                         f"LIMITED TIME OFFER - Don't miss out!"
        elif country == 'Japan':
            description = f"✨ {product_name} - 最高品質の製品 ✨ " \
                         f"{features}を搭載し、{currency_info['symbol']}{price}でご提供。 " \
                         f"信頼と品質の選択です。"
        elif country == 'Germany':
            description = f"🌟 {product_name} - Premium Qualität 🌟 " \
                         f"Mit {features} ausgestattet, erhältlich für {currency_info['symbol']}{price}. " \
                         f"Entdecken Sie den deutschen Qualitätsstandard."
        else:
            description = f"🌟 Introducing {product_name}! 🌟 " \
                         f"Featuring {features}, available for just {currency_info['symbol']}{price} ({currency_info['code']}). " \
                         f"Join thousands of satisfied customers worldwide!"
    
    # Add regulatory placeholders
    regulatory_text = ""
    if country == 'US':
        regulatory_text = "\n\n*FDA approved where applicable. Results may vary."
    elif country in ['Germany', 'France']:
        regulatory_text = "\n\n*CE marked. Conforms to European standards."
    elif country == 'Japan':
        regulatory_text = "\n\n*PSE認証取得。日本規格に準拠。"
    elif country == 'India':
        regulatory_text = "\n\n*BIS certified. Meets Indian standards."
    
    return description + regulatory_text

def test_cultural_adaptation():
    """Test the cultural adaptation logic"""
    
    test_cases = [
        {
            'name': 'US Marketing Tone',
            'input': {
                'product_name': 'Wireless Headphones',
                'features': '30-hour battery, noise cancellation',
                'price': '99.99',
                'currency': 'USD',
                'country': 'US',
                'language': 'English',
                'tone': 'marketing'
            }
        },
        {
            'name': 'Japan Formal Tone',
            'input': {
                'product_name': 'Wireless Headphones',
                'features': '30-hour battery, noise cancellation',
                'price': '99.99',
                'currency': 'JPY',
                'country': 'Japan',
                'language': 'Japanese',
                'tone': 'formal'
            }
        },
        {
            'name': 'Germany Casual Tone',
            'input': {
                'product_name': 'Wireless Headphones',
                'features': '30-hour battery, noise cancellation',
                'price': '99.99',
                'currency': 'EUR',
                'country': 'Germany',
                'language': 'German',
                'tone': 'casual'
            }
        }
    ]
    
    print("🧪 Testing Cultural Adaptation Logic")
    print("=" * 50)
    
    for test_case in test_cases:
        print(f"\n📝 Test: {test_case['name']}")
        print("-" * 30)
        
        result = generate_description(**test_case['input'])
        print(f"Product: {test_case['input']['product_name']}")
        print(f"Country: {test_case['input']['country']}")
        print(f"Language: {test_case['input']['language']}")
        print(f"Tone: {test_case['input']['tone']}")
        print(f"\nGenerated Description:")
        print(result)
        print("\n" + "=" * 50)

if __name__ == '__main__':
    test_cultural_adaptation()