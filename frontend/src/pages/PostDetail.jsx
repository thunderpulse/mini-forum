import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CommentForm from '../components/CommentForm.jsx';
import { postsAPI } from '../services/api.js';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await postsAPI.getPostById(id);
        setPost(response.data);
      } catch (error) {
        console.error('Error fetching post:', error);
        setError(error.response?.data?.message || 'Failed to load post');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleCommentAdded = (newComment) => {
    // Update the post with the new comment
    setPost(prevPost => ({
      ...prevPost,
      comments: [newComment, ...(prevPost.comments || [])]
    }));
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto text-center py-10">
        <p className="text-gray-600">Loading post...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto text-center py-10">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
        <Link to="/" className="text-blue-600 hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto text-center py-10">
        <p className="text-gray-600">Post not found</p>
        <Link to="/" className="text-blue-600 hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link to="/" className="text-[#22C55E] hover:text-[#0EA5E9] mb-4 inline-block transition-colors">
        ← Back to Home
      </Link>

      <article className="bg-[#111827] rounded-lg shadow-md p-6 border border-[#1F2937]">
        <h1 className="text-3xl font-bold mb-4 text-[#E5E7EB]">{post.title}</h1>
        
        <div className="text-sm text-[#6B7280] mb-4">
          by <span className="font-semibold text-[#E5E7EB]">{post.author.username}</span> 
          {' '}• {post.createdAt ? new Date(post.createdAt).toLocaleString() : 'Just now'}
        </div>
        
        <div className="prose max-w-none text-[#E5E7EB] mb-6">
          {(post.content || '').split('\n').map((paragraph, index) => (
            <p key={index} className="mb-4">{paragraph}</p>
          ))}
        </div>
      </article>

      <section className="mt-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-[#E5E7EB]">
            Comments ({post.comments ? post.comments.length : 0})
          </h2>
        </div>

        {post.comments && post.comments.length > 0 ? (
          <div className="space-y-4">
            {post.comments.map((comment) => (
              <div key={comment._id} className="bg-[#111827] p-4 rounded-lg border border-[#1F2937]">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="font-semibold text-[#22C55E]">{comment.author.username}</span>
                    <span className="text-[#6B7280] text-sm ml-2">
                      {comment.createdAt ? new Date(comment.createdAt).toLocaleString() : 'Just now'}
                    </span>
                  </div>
                </div>
                <p className="text-[#E5E7EB]">{comment.content}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[#6B7280] text-center py-4">No comments yet. Be the first to comment!</p>
        )}

        <CommentForm postId={id} onCommentAdded={handleCommentAdded} />
      </section>
    </div>
  );
};

export default PostDetail;