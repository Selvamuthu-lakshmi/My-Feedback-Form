import React, { useState } from 'react';
import './App.css';

function App() {
  // State for form inputs
  const [name, setName] = useState('');
  const [feedback, setFeedback] = useState('');
  // State to store all feedback entries
  const [feedbackList, setFeedbackList] = useState([]);
  // State for validation errors
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!name.trim() || !feedback.trim()) {
      setError('Please fill both Name and Feedback');
      return;
    }

    // Store the submitted feedback
    const newEntry = {
      id: Date.now(),
      name: name.trim(),
      feedback: feedback.trim()
    };
    
    setFeedbackList([newEntry, ...feedbackList]); // Add new entry to top
    
    // Clear form and error
    setName('');
    setFeedback('');
    setError('');
  };

  return (
    <div className="container">
      <h1>Feedback Form</h1>
      
      {/* Form Section */}
      <div className="form-section">
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>
          
          <div className="input-group">
            <label>Feedback:</label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Enter your feedback"
              rows="4"
            />
          </div>
          
          {error && <p className="error">{error}</p>}
          
          <button type="submit">Submit</button>
        </form>
      </div>

      {/* Feedback List Section */}
      <div className="list-section">
        <h2>Submitted Feedback</h2>
        {feedbackList.length === 0 ? (
          <p>No feedback yet.</p>
        ) : (
          <ul>
            {feedbackList.map((item) => (
              <li key={item.id} className="feedback-card">
                <strong>{item.name}</strong>
                <p>{item.feedback}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;