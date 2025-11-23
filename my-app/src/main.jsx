import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import ThemeProvider from './components/theme-provider'
import ContextProvider from './context/Context.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <ContextProvider>
      <App />
    </ContextProvider>
  </ThemeProvider>
)
