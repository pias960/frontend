
import router from './routes'
import { RouterProvider } from 'react-router-dom'
import AuthProvider from './features/auth/services/auth.state'
import {AiContextProvider} from './features/ai/services/ai.context'


function App() {
  return (
  
      <>
      <AuthProvider>
        <AiContextProvider> 
        <RouterProvider router={router} />  
        </AiContextProvider>
     
      </AuthProvider>
      </>

  )
}

export default App