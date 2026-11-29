import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource/great-vibes'
import '@fontsource/oswald/500.css'
import '@fontsource/oswald/600.css'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)
