import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
// הוספנו את defaultSystem
import { ChakraProvider, defaultSystem } from '@chakra-ui/react'
import { AuthProvider } from './context/AuthContext'

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    {/* חובה בגרסה 3 להעביר value */}
    <ChakraProvider value={defaultSystem}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ChakraProvider>
  </React.StrictMode>,
)