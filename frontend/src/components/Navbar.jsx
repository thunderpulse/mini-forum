import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="bg-[#111827] text-[#E5E7EB] p-4 shadow-md border-b border-[#1F2937]">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">
          <Link to="/" className="text-[#22C55E] hover:text-[#0EA5E9] transition-colors">Midnight Threads</Link>
        </div>
        
        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-[#E5E7EB]">Hello, <span className="text-[#22C55E] font-semibold">{user.username}</span></span>
              <Link 
                to="/create-post" 
                className="bg-[#22C55E] text-[#020617] px-4 py-2 rounded hover:opacity-90 transition btn-primary-glow"
              >
                Create Post
              </Link>
              <button 
                onClick={handleLogout}
                className="bg-[#F97316] hover:bg-[#fb923c] px-4 py-2 rounded transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="text-[#E5E7EB] hover:text-[#22C55E] transition-colors"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="bg-[#22C55E] text-[#020617] px-4 py-2 rounded hover:opacity-90 transition btn-primary-glow"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;