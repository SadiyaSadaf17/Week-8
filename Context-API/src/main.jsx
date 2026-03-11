import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CounterContextProvider from './Contexts/CounterContextProvider.jsx'
import UserContextProvider from './Contexts/UserContextProvider.jsx'

createRoot(document.getElementById('root')).render(
    // wrap root component with provider
    <UserContextProvider>

    <CounterContextProvider>
        <App />
    </CounterContextProvider>
    </UserContextProvider>
)
