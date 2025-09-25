import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom";

createRoot(document.getElementById('root')).render(
    <StrictMode>
        { /* Wrap App with BrowserRouter to enable React Router */ }
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>,
)
