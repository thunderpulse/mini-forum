import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { postsAPI } from '../services/api.js';

const PostForm = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      setError('Title and content are required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await postsAPI.createPost({ title, content });
      navigate('/');
    } catch (error) {
      console.error('Error creating post:', error);
      setError(error.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-[#111827] p-6 rounded-lg shadow-md border border-[#1F2937]">
      <h2 className="text-2xl font-bold mb-6 text-[#E5E7EB]">Create New Post</h2>
      
      {error && (
        <div className="bg-[#1F2937] border border-[#F97316] text-[#F97316] px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="title" className="block text-[#E5E7EB] font-medium mb-2">
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 bg-[#020617] border border-[#1F2937] rounded-md focus:outline-none focus:ring-2 focus:ring-[#22C55E] text-[#E5E7EB]"
            placeholder="Enter post title"
            disabled={loading}
          />
        </div>

        <div className="mb-6">
          <label htmlFor="content" className="block text-[#E5E7EB] font-medium mb-2">
            Content
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="6"
            className="w-full px-3 py-2 bg-[#020617] border border-[#1F2937] rounded-md focus:outline-none focus:ring-2 focus:ring-[#22C55E] text-[#E5E7EB]"
            placeholder="Write your post content here..."
            disabled={loading}
          />
        </div>

        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-4 py-2 text-[#6B7280] hover:text-[#E5E7EB]"
            disabled={loading}
          >
            Cancel
          </button>
          
          <button
            type="submit"
            disabled={loading}
            className={`px-6 py-2 bg-[#22C55E] text-[#020617] rounded-md hover:opacity-90 transition ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            } btn-primary-glow`}
          >
            {loading ? 'Creating...' : 'Create Post'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;