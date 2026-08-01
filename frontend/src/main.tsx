import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import ShopContextProvider from './context/ShopContext.jsx';
import ErrorBoundary from './components/ui/ErrorBoundary';
import App from './App';
import './index.css';

const container = document.getElementById('root');
if (!container) {
  throw new Error('Failed to find the root element');
}

const root = createRoot(container);
root.render(
  <StrictMode>
    <BrowserRouter>
      <ShopContextProvider>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </ShopContextProvider>
    </BrowserRouter>
  </StrictMode>
);
