import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import ChatBot from './components/ChatBot';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('chatbot');

  return (
    <div className="App">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-content">
        {activeTab === 'chatbot' ? <ChatBot /> : <Dashboard />}
      </div>
      <footer className="footer">
        <div className="container">
          <p>© 2026 Virtual AI Assistant | Powered by Free APIs | Plant Green Inertia Private Limited</p>
        </div>
      </footer>
    </div>
  );
}

export default App;