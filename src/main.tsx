import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { SortContextProvider } from './context/sort.tsx'
import { ContextSearchProvider } from './context/search.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SortContextProvider>
      <ContextSearchProvider>
        <App />
      </ContextSearchProvider>
    </SortContextProvider>
  </StrictMode>
)
