import UserProvider from './context/UserProvider'
import { createRoot } from 'react-dom/client'
import App from './app/App.jsx'

createRoot(document.getElementById('root')).render(
  <UserProvider>
     <App />
  </UserProvider>
   
)
