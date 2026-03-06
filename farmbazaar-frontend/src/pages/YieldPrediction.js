import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyBXZjss_M1UnGePmnKY3Wjq8fkDzEP8_xU";
const genAI = new GoogleGenerativeAI(API_KEY);

function YieldPrediction() {
  const [form, setForm] = useState({
    Crop: "Rice",
    Crop_Year: "2020",
    Season: "Kharif",
    State: "Karnataka",
    Area: 5000,
    Production: 10000,
    Annual_Rainfall: 1200,
    Fertilizer: 300,
    Pesticide: 50,
  });

  const [prediction, setPrediction] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [genLoading, setGenLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]:
        ["Area", "Production", "Annual_Rainfall", "Fertilizer", "Pesticide"].includes(
          name
        ) ? parseFloat(value) : value,
    });
  };

  // Fetch prediction from backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPrediction(null);
    setRecommendations(null);
    setReport(null);

    try {
      const res = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setPrediction(data.predicted_yield);

      // Generate recommendations locally
      generateRecommendations(data.predicted_yield);
    } catch (err) {
      setPrediction("Error fetching prediction");
    }
    setLoading(false);
  };

  // Generate recommendations based on yield
  const generateRecommendations = (predictedYield) => {
    let yieldStatus = "";
    if (form.Crop === "Rice") {
      if (predictedYield > 5) yieldStatus = "good";
      else if (predictedYield > 3) yieldStatus = "average";
      else yieldStatus = "needs improvement";
    } else {
      if (predictedYield > 4) yieldStatus = "good";
      else if (predictedYield > 2) yieldStatus = "average";
      else yieldStatus = "needs improvement";
    }

    setRecommendations({
      yieldStatus,
      items: [
        {
          title: "Optimize Water Management",
          description: `With ${form.Annual_Rainfall}mm rainfall in ${form.State}, use controlled irrigation.`,
        },
        {
          title: "Balanced Fertilizer",
          description: `Current usage of ${form.Fertilizer}kg can be adjusted with soil testing.`,
        },
        {
          title: "Integrated Pest Management",
          description: `For ${form.Season} in ${form.State}, mix biological controls with ${form.Pesticide}kg pesticides.`,
        },
        {
          title: "Crop Rotation",
          description: `Rotate crops after ${form.Crop} to improve soil fertility.`,
        },
      ],
    });
  };

  // Generate detailed AI Report
  const handleGenAIReport = async () => {
    setGenLoading(true);
    setReport(null);
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      const prompt = `
      Generate a detailed agricultural analysis report for the farmer:
      - Crop: ${form.Crop}
      - Season: ${form.Season}
      - State: ${form.State}
      - Year: ${form.Crop_Year}
      - Area: ${form.Area} hectares
      - Production: ${form.Production} metric tons
      - Rainfall: ${form.Annual_Rainfall} mm
      - Fertilizer: ${form.Fertilizer} kg
      - Pesticide: ${form.Pesticide} kg
      - Predicted Yield: ${prediction} tonnes/hectare

      Provide:
      1. Crop Summary
      2. Input Analysis (fertilizer, pesticide, rainfall)
      3. Production Forecast
      4. Recommendations (3–5 points)
      5. Market Outlook (expected price range, demand level, best markets).
      Format it cleanly.
      `;

      const resultAI = await model.generateContent(prompt);
      setReport(resultAI.response.text());
    } catch (err) {
      setReport("Error generating AI report.");
    }
    setGenLoading(false);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <h2 className="mb-3">🌾 Yield & Price Prediction</h2>
        <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
          {/* Crop Selection */}
          <div className="mb-3">
            <label className="form-label">Crop Name</label>
            <input
              type="text"
              className="form-control"
              name="Crop"
              value={form.Crop}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Crop Year</label>
              <input
                type="number"
                className="form-control"
                name="Crop_Year"
                value={form.Crop_Year}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Season</label>
              <input
                type="text"
                className="form-control"
                name="Season"
                value={form.Season}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">State</label>
            <input
              type="text"
              className="form-control"
              name="State"
              value={form.State}
              onChange={handleChange}
              required
            />
          </div>

          {/* Numeric Inputs */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Area (hectares)</label>
              <input
                type="number"
                className="form-control"
                name="Area"
                value={form.Area}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Production (tons)</label>
              <input
                type="number"
                className="form-control"
                name="Production"
                value={form.Production}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Rainfall (mm)</label>
              <input
                type="number"
                className="form-control"
                name="Annual_Rainfall"
                value={form.Annual_Rainfall}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Fertilizer (kg)</label>
              <input
                type="number"
                className="form-control"
                name="Fertilizer"
                value={form.Fertilizer}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Pesticide (kg)</label>
              <input
                type="number"
                className="form-control"
                name="Pesticide"
                value={form.Pesticide}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-success" disabled={loading}>
            {loading ? "Predicting..." : "🔍 Predict Yield"}
          </button>
        </form>

        {/* Prediction Result */}
        {prediction && (
          <div className="alert alert-info mt-3">
            <strong>Predicted Yield:</strong> {prediction} tonnes/hectare
          </div>
        )}

        {/* Recommendations */}
        {recommendations && (
          <div className="card mt-3 p-3">
            <h5>💡 Recommendations</h5>
            <ul>
              {recommendations.items.map((rec, i) => (
                <li key={i}>
                  <strong>{rec.title}:</strong> {rec.description}
                </li>
              ))}
            </ul>
            <button
              className="btn btn-outline-primary btn-sm mt-2"
              onClick={handleGenAIReport}
              disabled={genLoading}
            >
              {genLoading ? "Generating Report..." : "📊 Generate Full Report"}
            </button>
          </div>
        )}

        {/* AI Report */}
        {report && (
          <div className="card mt-3 p-3">
            <h5>📝 AI Generated Report</h5>
            <pre style={{ whiteSpace: "pre-wrap" }}>{report}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default YieldPrediction;