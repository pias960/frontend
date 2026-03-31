import React from 'react'
import './auth.style.scss'
import { useNavigate,Link } from 'react-router-dom'
import useAuth from '../services/auth.hook'
const Login = () => {
  const { handleLogin } = useAuth();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const user = await handleLogin({ email, password });
      if (user) navigate('/');
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Login failed');
    }
  }
  return (
   <>
   <main>
    <div className="form-container">
      <h1>Login</h1>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete='false'
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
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