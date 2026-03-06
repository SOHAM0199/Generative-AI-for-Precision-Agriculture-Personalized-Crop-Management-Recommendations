import React, { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = "AIzaSyBXZjss_M1UnGePmnKY3Wjq8fkDzEP8_xU";
const genAI = new GoogleGenerativeAI(API_KEY);

function DiseaseDetection() {
  const [plantType, setPlantType] = useState('');
  const [image, setImage] = useState(null);
  const [result, setResult] = useState('');
  const [aiAdvice, setAIAdvice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleImageChange = e => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    const formData = new FormData();
    formData.append('plantType', plantType);
    formData.append('image', image);
    try {
      const res = await fetch('http://localhost:5000/predictdisease', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      setResult(data.result);
    } catch (err) {
      setResult('Error fetching disease prediction');
    }
    setLoading(false);
  };

  const handleGenAIAdvice = async () => {
    setLoading(true);
    setAIAdvice('');
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      const prompt = `Give detailed advice for treating and preventing diseases in ${plantType} plants in India.`;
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
        <h2 className="mb-3">Disease Detection</h2>
        <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
          <div className="mb-3">
            <label className="form-label">Plant Type</label>
            <input type="text" className="form-control" value={plantType} onChange={e => setPlantType(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Upload Plant Image</label>
            <input type="file" className="form-control" accept="image/*" onChange={handleImageChange} required />
          </div>
          <button type="submit" className="btn btn-warning" disabled={loading}>Analyze Disease</button>
        </form>
        {result && (
          <div className="card mt-3 p-3">
            <h5>Disease Analysis</h5>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{result}</pre>
            <button className="btn btn-outline-success btn-sm mt-2" onClick={handleGenAIAdvice} disabled={loading}>Get GenAI Advice</button>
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

export default DiseaseDetection;
