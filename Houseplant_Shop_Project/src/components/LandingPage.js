
import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();
  return (
    <div style={{textAlign:'center', backgroundImage:'url(/sample-background.jpg)', height:'100vh'}}>
      <h1>Plantify Co.</h1>
      <p>Your one-stop shop for beautiful houseplants.</p>
      <button onClick={() => navigate('/products')}>Get Started</button>
    </div>
  );
}

export default LandingPage;
