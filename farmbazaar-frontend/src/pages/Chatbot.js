import React, { useState, useEffect, useRef } from 'react';
import DOMPurify from 'dompurify';
import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = "AIzaSyBXZjss_M1UnGePmnKY3Wjq8fkDzEP8_xU";
const genAI = new GoogleGenerativeAI(API_KEY);

const SYSTEM_PROMPT = `You are an AI assistant for FarmBazaar, an agricultural marketplace in India. Keep responses concise, practical, and focused on the user's needs.\n\nFormatting guidelines:\n- Use simple bullet points (•) for lists\n- Use numbered lists only for step-by-step instructions\n- Keep paragraphs short (2-3 sentences max)\n- Bold only the most critical information\n- Avoid unnecessary introductions or conclusions\n\nUser types:\n- Farmers: Need farming advice, pest control, pricing help\n- Buyers: Need crop info, quality assessment, market trends\n\nAlways consider the user's region and respond in their preferred language.`;

function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          type: 'bot',
          content:
            '<p>How can I help with your farming needs today?</p><ul><li>Crop advice</li><li>Pest control</li><li>Market prices</li></ul>',
        },
      ]);
    }
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const formatResponse = (text) => {
    let formattedText = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n\s*[-•]\s*/g, '\n• ')
      .replace(/\n\s*\d+\.\s*/g, '\n$&')
      .replace(/\n{3,}/g, '\n\n');
    formattedText = formattedText
      .split('\n\n')
      .map((para) => {
        if (para.startsWith('•') || para.match(/^\d+\./)) {
          const listType = para.match(/^\d+\./) ? 'ol' : 'ul';
          const items = para
            .split('\n')
            .filter((item) => item.trim())
            .map((item) => `<li>${item.replace(/^[•\d+\.]/, '').trim()}</li>`)
            .join('');
          return `<${listType}>${items}</${listType}>`;
        }
        return `<p>${para.trim()}</p>`;
      })
      .join('');
    return DOMPurify.sanitize(formattedText);
  };

  const sendMessage = async (messageText) => {
    if (!messageText.trim()) return;
    setMessages((prev) => [...prev, { type: 'user', content: messageText }]);
    setLoading(true);
    setError(null);
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
      const recentMessages = messages.slice(-3);
      const historyText = recentMessages
        .map((msg) => `${msg.type === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
        .join('\n');
      const finalPrompt = `${SYSTEM_PROMPT}\n\nCurrent conversation:\n${historyText}\n\nUser: ${messageText}\nAssistant: (respond concisely)`;
      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: finalPrompt }] }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 500,
          topK: 40,
          topP: 0.95,
        },
        safetySettings: [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        ],
      });
      const responseText = result.response.text();
      const formattedResponse = formatResponse(responseText);
      setMessages((prev) => [...prev, { type: 'bot', content: formattedResponse }]);
    } catch (err) {
      setError('Failed to get response. Please try again.');
      setMessages((prev) => [
        ...prev,
        { type: 'bot', content: '<p>Sorry, I encountered an error. Please try again.</p>' },
      ]);
    } finally {
      setLoading(false);
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <h2 className="mb-3">FarmBazaar Chatbot (GenAI)</h2>
        <div className="card p-4 shadow-sm mb-3" style={{ minHeight: '400px', maxHeight: '500px', overflowY: 'auto' }}>
          {messages.map((msg, idx) => (
            <div key={idx} className={`mb-2 text-${msg.type === 'user' ? 'end' : 'start'}`}> 
              <div
                className={`d-inline-block p-2 rounded ${msg.type === 'user' ? 'bg-primary text-white' : 'bg-light text-dark'}`}
                dangerouslySetInnerHTML={{ __html: msg.content }}
              />
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
        <form onSubmit={handleSubmit} className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Type your question..."
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={loading}
            required
          />
          <button className="btn btn-success" type="submit" disabled={loading}>Send</button>
        </form>
        {error && <div className="alert alert-danger mt-2">{error}</div>}
      </div>
    </div>
  );
}

export default Chatbot;
