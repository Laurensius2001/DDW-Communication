import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <SmoothScrollProvider>
        <App />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              borderRadius: '0px',
              background: '#111111',
              color: '#F5F3EF',
              border: '1px solid #B09B72',
              fontFamily: 'Manrope, Inter, sans-serif',
              fontSize: '12px',
              letterSpacing: '0.06em',
            },
          }}
        />
      </SmoothScrollProvider>
    </BrowserRouter>
  </StrictMode>,
)
