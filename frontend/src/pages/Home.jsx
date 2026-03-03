import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard.jsx';
import { postsAPI } from '../services/api.js';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await postsAPI.getAllPosts();
        setPosts(response.data);
      } catch (error) {
        console.error('Error fetching posts:', error);
        setError(error.response?.data?.message || 'Failed to load posts');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto text-center py-10">
        <p className="text-gray-600">Loading posts...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[#E5E7EB]">Recent Posts</h1>
      </div>

      {error && (
        <div className="bg-[#1F2937] border border-[#F97316] text-[#F97316] px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {posts.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-[#6B7280] mb-4">No posts yet. Be the first to create one!</p>
          <Link 
            to="/create-post" 
            className="inline-block bg-[#22C55E] text-[#020617] px-6 py-2 rounded hover:opacity-90 transition btn-primary-glow"
          >
            Create Post
          </Link>
        </div>
      ) : (
        <div>
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;