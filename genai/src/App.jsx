
import router from './routes'
import { RouterProvider } from 'react-router-dom'
import AuthProvider from './features/auth/services/auth.state'
function App() {
  return (
  
      <>
      <AuthProvider>
      <RouterProvider router={router} />
      </AuthProvider>
      </>

  )
}

export default App