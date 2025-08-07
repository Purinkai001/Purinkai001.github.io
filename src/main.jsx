// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
// 1. Import HashRouter instead of BrowserRouter
import { HashRouter } from 'react-router-dom';
import QuizProvider from './contexts/QuizContext.jsx';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. Use HashRouter here */}
    <HashRouter>
      <QuizProvider>
        <App />
      </QuizProvider>
    </HashRouter>
  </React.StrictMode>
);