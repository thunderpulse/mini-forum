import { useState } from 'react';
import { postsAPI } from '../services/api.js';

const CommentForm = ({ postId, onCommentAdded }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Comment content is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await postsAPI.addComment(postId, { content });
      setContent('');
      onCommentAdded(response.data); // Pass the new comment to parent
    } catch (error) {
      console.error('Error adding comment:', error);
      setError(error.response?.data?.message || 'Failed to add comment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-3 text-[#E5E7EB]">Add a Comment</h3>
      
      {error && (
        <div className="bg-[#1F2937] border border-[#F97316] text-[#F97316] px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="3"
            className="w-full px-3 py-2 bg-[#020617] border border-[#1F2937] rounded-md focus:outline-none focus:ring-2 focus:ring-[#22C55E] text-[#E5E7EB]"
            placeholder="Write your comment here..."
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`px-4 py-2 bg-[#22C55E] text-[#020617] rounded-md hover:opacity-90 transition ${
            loading ? 'opacity-50 cursor-not-allowed' : ''
          } btn-primary-glow`}
        >
          {loading ? 'Adding...' : 'Add Comment'}
        </button>
      </form>
    </div>
  );
};

export default CommentForm;