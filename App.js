import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    productName: '',
    features: '',
    price: '',
    country: '',
    language: '',
    tone: 'formal'
  });
  
  const [countries, setCountries] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [tones, setTones] = useState([]);
  const [generatedDescription, setGeneratedDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [comparisonMode, setComparisonMode] = useState(false);
  const [comparisonResults, setComparisonResults] = useState([]);

  useEffect(() => {
    fetchDropdownData();
  }, []);

  const fetchDropdownData = async () => {
    try {
      const [countriesRes, languagesRes, tonesRes] = await Promise.all([
        axios.get('/countries'),
        axios.get('/languages'),
        axios.get('/tones')
      ]);
      
      setCountries(countriesRes.data);
      setLanguages(languagesRes.data);
      setTones(tonesRes.data);
    } catch (err) {
      console.error('Error fetching dropdown data:', err);
      // Set default values if API fails
      setCountries(['US', 'UK', 'Germany', 'France', 'Japan', 'India', 'Canada', 'Australia']);
      setLanguages(['English', 'German', 'French', 'Japanese', 'Hindi', 'Spanish']);
      setTones(['formal', 'casual', 'marketing']);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateDescription = async () => {
    // Validate form
    if (!formData.productName || !formData.features || !formData.price || 
        !formData.country || !formData.language) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/generate-description', formData);
      setGeneratedDescription(response.data.description);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate description');
    } finally {
      setLoading(false);
    }
  };

  const generateComparison = async () => {
    if (!formData.productName || !formData.features || !formData.price) {
      setError('Please fill in product details first');
      return;
    }

    setLoading(true);
    setError('');
    const results = [];

    try {
      // Generate for multiple countries
      const countriesToCompare = ['US', 'UK', 'Germany', 'Japan'];
      
      for (const country of countriesToCompare) {
        try {
          const response = await axios.post('/generate-description', {
            ...formData,
            country
          });
          results.push({
            country,
            description: response.data.description
          });
        } catch (err) {
          console.error(`Failed to generate for ${country}:`, err);
          results.push({
            country,
            description: 'Failed to generate for this country.'
          });
        }
      }
      
      setComparisonResults(results);
      setComparisonMode(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate comparison');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const resetForm = () => {
    setFormData({
      productName: '',
      features: '',
      price: '',
      country: '',
      language: '',
      tone: 'formal'
    });
    setGeneratedDescription('');
    setComparisonResults([]);
    setComparisonMode(false);
    setError('');
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>🌍 Multilingual Product Description Generator</h1>
          <p className="subtitle">AI-powered tool to create culturally adapted product descriptions</p>
        </header>

        <div className="main-content">
          <div className="form-section">
            <h2>Product Details</h2>
            
            <div className="form-group">
              <label htmlFor="productName">Product Name *</label>
              <input
                type="text"
                id="productName"
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                placeholder="e.g., Wireless Bluetooth Headphones"
              />
            </div>

            <div className="form-group">
              <label htmlFor="features">Key Features *</label>
              <textarea
                id="features"
                name="features"
                value={formData.features}
                onChange={handleChange}
                placeholder="e.g., 30-hour battery life, noise cancellation, waterproof"
                rows="3"
              />
            </div>

            <div className="form-group">
              <label htmlFor="price">Price *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g., 99.99"
                step="0.01"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="country">Target Country *</label>
                <select
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                >
                  <option value="">Select Country</option>
                  {countries.map(country => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="language">Language *</label>
                <select
                  id="language"
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                >
                  <option value="">Select Language</option>
                  {languages.map(language => (
                    <option key={language} value={language}>{language}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="tone">Tone</label>
              <select
                id="tone"
                name="tone"
                value={formData.tone}
                onChange={handleChange}
              >
                {tones.map(tone => (
                  <option key={tone} value={tone}>
                    {tone.charAt(0).toUpperCase() + tone.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="button-group">
              <button 
                className="btn btn-primary" 
                onClick={generateDescription}
                disabled={loading}
              >
                {loading ? 'Generating...' : 'Generate Description'}
              </button>
              
              <button 
                className="btn btn-secondary" 
                onClick={generateComparison}
                disabled={loading}
              >
                Compare Countries
              </button>
              
              <button 
                className="btn btn-outline" 
                onClick={resetForm}
              >
                Reset
              </button>
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}
          </div>

          <div className="output-section">
            {comparisonMode ? (
              <>
                <h2>Country Comparison</h2>
                <div className="comparison-grid">
                  {comparisonResults.map((result, index) => (
                    <div key={index} className="comparison-card">
                      <div className="card-header">
                        <h3>{result.country}</h3>
                        <button 
                          className="copy-btn"
                          onClick={() => copyToClipboard(result.description)}
                        >
                          {copied ? '✓ Copied' : 'Copy'}
                        </button>
                      </div>
                      <p className="description-text">{result.description}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : generatedDescription ? (
              <>
                <h2>Generated Description</h2>
                <div className="description-box">
                  <div className="description-header">
                    <span className="country-badge">{formData.country}</span>
                    <span className="language-badge">{formData.language}</span>
                    <span className="tone-badge">{formData.tone}</span>
                  </div>
                  <p className="description-text">{generatedDescription}</p>
                  <button 
                    className="copy-btn"
                    onClick={() => copyToClipboard(generatedDescription)}
                  >
                    {copied ? '✓ Copied' : 'Copy to Clipboard'}
                  </button>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <p>Fill in the product details and click "Generate Description" to get started</p>
              </div>
            )}
          </div>
        </div>

        <footer className="footer">
          <p>AI-Powered Multilingual Product Description Generator | Built with React & Node.js</p>
        </footer>
      </div>
    </div>
  );
}

export default App;