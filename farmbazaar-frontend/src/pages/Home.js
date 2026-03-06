import React from 'react';

function Home() {
  return (
    <div className="text-center">
      <h1 className="display-4 fw-bold mb-3">Welcome to FarmBazaar</h1>
      <p className="lead mb-4">Empowering farmers with AI-driven tools for crop yield prediction, price forecasting, disease detection, and expert advice. Our platform leverages the latest in generative AI to help you make smarter decisions and improve your harvests.</p>
      <div className="row justify-content-center mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Yield Prediction</h5>
              <p className="card-text">Estimate your crop yield with advanced models and get a full AI-generated report.</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Price Prediction</h5>
              <p className="card-text">Forecast market prices and get AI-powered selling advice for your crops.</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Disease Detection</h5>
              <p className="card-text">Upload plant images for instant AI analysis and treatment recommendations.</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Chatbot</h5>
              <p className="card-text">Get expert answers to your farming questions with our GenAI-powered assistant.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="alert alert-success mt-4">
        <strong>FarmBazaar uses Google GenAI to provide region-specific, practical advice for Indian farmers.</strong>
      </div>
    </div>
  );
}

export default Home;
