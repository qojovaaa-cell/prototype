import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import './assets/css/custom.css'
import App from './App'
import { QueryClientProvider } from '@tanstack/react-query'
import queryClient from '@/context/querycontext/reactquerycontext'
import { ToastProvider } from '@/WDNA_COMPONENTS/Toast/toaster'

createRoot(document.getElementById('wdna-root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <App />
      </ToastProvider>
    </QueryClientProvider>
  </StrictMode>,
)
