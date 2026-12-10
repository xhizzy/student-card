import React from 'react';
import './App.css';

function App() {
  // Input: Collecting data from the user when component evaluates
  const studentName = window.prompt("Enter Student Name:", "John Doe");
  const course = window.prompt("Enter Course Name:", "Software Engineering");
  const feeInput = window.prompt("Enter Tuition Fee (Naira):", "200000");
  
  // Processing: Converting input to a number and calculating discounts
  const fee = Number(feeInput);
  const discountRate = 0.10;
  const isEligibleForDiscount = fee > 150000;
  const finalFee = isEligibleForDiscount ? fee - (fee * discountRate) : fee;

  // Inline styling properties
  const cardStyle = {
    backgroundColor: '#fff',
    border: '2px solid #0d47a1',
    borderRadius: '10px',
    padding: '20px',
    maxWidth: '400px',
    margin: '20px auto',
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
  };

  // Output: Nested JSX elements with expressions
  return (
    <div className="app-container" style={{ textAlign: 'center', padding: '40px' }}>
      <h1>Topaz ICT Enrollment</h1>
      
      <div style={cardStyle}>
        <h2>{studentName}</h2>
        <p><strong>Course:</strong> {course}</p>
        <p><strong>Original Fee:</strong> ₦{fee.toLocaleString()}</p>
        
        {/* Conditional JSX Expression */}
        {isEligibleForDiscount ? (
          <div style={{ backgroundColor: '#e8f5e9', padding: '10px', borderRadius: '5px' }}>
            <p style={{ color: 'green', margin: 0 }}>10% Discount Applied!</p>
            <h3>Final Fee: ₦{finalFee.toLocaleString()}</h3>
          </div>
        ) : (
          <h3>Final Fee: ₦{finalFee.toLocaleString()}</h3>
        )}
      </div>
    </div>
  );
}

export default App;