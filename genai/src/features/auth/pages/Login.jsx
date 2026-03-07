import React from 'react'
import './auth.style.scss'
import { useNavigate,Link } from 'react-router-dom'
import useAuth from '../services/auth.hook'
const Login = () => {
  const { handleLogin } = useAuth();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const handleSubmit = (e) => { 
    e.preventDefault();
    handleLogin({ email, password });
  }
  const navigate = useNavigate();
  return (
   <>
   <main>
    <div className="form-container">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input type="email" onChange={(e) => setEmail(e.target.value)} id="email" name="email" required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input type="password" onChange={(e) => setPassword(e.target.value)} id="password" name="password" required />
        </div>
        <button type="submit" className="button primary">Login</button>
      </form>
      <p>Don't have an account? <Link onClick={() => navigate('/register')}>Register</Link></p>
    </div>
   </main>
   </>
  )
}

export default Login