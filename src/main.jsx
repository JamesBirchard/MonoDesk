import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import './styles/variables.css';
import './index.css';
import App from './App.jsx';
import {AuthProvider} from './context/AuthContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>      
    <BrowserRouter>
      <AuthProvider>
      <StoreProvider>     
          <App />    
      </StoreProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);