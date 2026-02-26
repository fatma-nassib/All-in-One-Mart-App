import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found')
}

// Add error handler for unhandled errors
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error)
  rootElement.innerHTML = `
    <div style="padding: 20px; font-family: Arial, sans-serif; maxWidth: 800px; margin: 50px auto;">
      <h1 style="color: #d32f2f;">⚠️ Application Error</h1>
      <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
        <h2>Error Details:</h2>
        <pre style="background: white; padding: 10px; overflow: auto; border: 1px solid #ccc;">${event.error?.message || event.message}</pre>
        ${event.error?.stack ? `<pre style="background: white; padding: 10px; overflow: auto; border: 1px solid #ccc; font-size: 12px;">${event.error.stack}</pre>` : ''}
      </div>
      <div style="background: #e3f2fd; padding: 15px; border-radius: 8px;">
        <h3>What to check:</h3>
        <ul>
          <li>Open browser console (F12) for more details</li>
          <li>Check terminal for build errors</li>
          <li>Run: <code>npm install</code> to install dependencies</li>
          <li>Restart dev server: <code>npm run dev</code></li>
        </ul>
      </div>
    </div>
  `
})

// Add unhandled promise rejection handler
window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason)
})

try {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  console.log('✅ React app rendered successfully')
} catch (error) {
  console.error('❌ Failed to render app:', error)
  rootElement.innerHTML = `
    <div style="padding: 20px; font-family: monospace; background: #fee; border: 2px solid #f00;">
      <h1>Failed to load application</h1>
      <pre style="background: #fff; padding: 10px; border: 1px solid #ccc; overflow: auto;">${error instanceof Error ? error.stack || error.message : String(error)}</pre>
      <p>Check the browser console (F12) for more details.</p>
    </div>
  `
}
