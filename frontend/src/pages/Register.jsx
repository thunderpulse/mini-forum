import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { authAPI } from '../services/api.js';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!username.trim() || !password.trim()) {
      setError('Username and password are required');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await authAPI.register({ username, password });
      login(response.data); // Save user data and token
      navigate('/');
    } catch (error) {
      console.error('Registration error:', error);
      setError(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-[#111827] p-8 rounded-lg shadow-md border border-[#1F2937]">
      <h2 className="text-2xl font-bold mb-6 text-center text-[#E5E7EB]">Register</h2>
      
      {error && (
        <div className="bg-[#1F2937] border border-[#F97316] text-[#F97316] px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="username" className="block text-[#E5E7EB] font-medium mb-2">
            Username
          </label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-3 py-2 bg-[#020617] border border-[#1F2937] rounded-md focus:outline-none focus:ring-2 focus:ring-[#22C55E] text-[#E5E7EB]"
            placeholder="Choose a username"
            disabled={loading}
          />
        </div>

        <div className="mb-6">
          <label htmlFor="password" className="block text-[#E5E7EB] font-medium mb-2">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 bg-[#020617] border border-[#1F2937] rounded-md focus:outline-none focus:ring-2 focus:ring-[#22C55E] text-[#E5E7EB]"
            placeholder="Create a password (min 6 characters)"
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 px-4 bg-[#22C55E] text-[#020617] rounded-md hover:opacity-90 transition ${
            loading ? 'opacity-50 cursor-not-allowed' : ''
          } btn-primary-glow`}
        >
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      <div className="mt-4 text-center">
        <p className="text-[#6B7280]">
          Already have an account?{' '}
          <Link to="/login" className="text-[#22C55E] hover:text-[#0EA5E9] transition-colors">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;