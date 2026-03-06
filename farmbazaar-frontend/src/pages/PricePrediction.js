import React, { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = "AIzaSyBXZjss_M1UnGePmnKY3Wjq8fkDzEP8_xU";
const genAI = new GoogleGenerativeAI(API_KEY);

function PricePrediction() {
  const [form, setForm] = useState({ crop: '', market: '' });
  const [result, setResult] = useState('');
  const [aiAdvice, setAIAdvice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    // Placeholder: No backend for price prediction
    setResult('Price prediction feature coming soon.');
    setLoading(false);
  };

  const handleGenAIAdvice = async () => {
    setLoading(true);
    setAIAdvice('');
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      const prompt = `Give market price advice for ${form.crop} in ${form.market}, India. Include selling tips and price trends.`;
      const resultAI = await model.generateContent(prompt);
      setAIAdvice(resultAI.response.text());
    } catch (err) {
      setAIAdvice('Error generating advice');
    }
    setLoading(false);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h2 className="mb-3">Price Prediction</h2>
        <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
          <div className="mb-3">
            <label className="form-label">Crop Name</label>
            <input type="text" className="form-control" name="crop" value={form.crop} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Market</label>
            <input type="text" className="form-control" name="market" value={form.market} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>Predict Price</button>
        </form>
        {result && (
          <div className="alert alert-info mt-3">
            <strong>{result}</strong>
            <button className="btn btn-outline-success btn-sm ms-3" onClick={handleGenAIAdvice} disabled={loading}>Get GenAI Advice</button>
          </div>
        )}
        {aiAdvice && (
          <div className="card mt-3 p-3">
            <h5>GenAI Advice</h5>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{aiAdvice}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default PricePrediction;
