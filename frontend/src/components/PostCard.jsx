import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  // Limit content preview to 150 characters
  const contentPreview = post.content && post.content.length > 150 
    ? post.content.substring(0, 150) + '...' 
    : post.content || '';

  return (
    <div className="bg-[#111827] rounded-lg shadow-md p-6 mb-4 border border-[#1F2937] transition-all duration-300 hover:border-[#22C55E]">
      <h3 className="text-xl font-bold mb-2 text-[#22C55E]">
        <Link to={`/post/${post._id}`} className="hover:text-[#0EA5E9] transition-colors">
          {post.title}
        </Link>
      </h3>
      
      <div className="text-sm text-[#6B7280] mb-3">
        by <span className="font-semibold text-[#E5E7EB]">{post.author.username}</span> 
        {' '}• {post.createdAt ? new Date(post.createdAt).toLocaleString() : 'Just now'}
      </div>
      
      <p className="text-[#E5E7EB] mb-3">{contentPreview}</p>
      
      <div className="flex justify-between items-center">
        <Link 
          to={`/post/${post._id}`} 
          className="text-[#22C55E] hover:text-[#0EA5E9] transition-colors"
        >
          View full post ({post.comments ? post.comments.length : 0} comments)
        </Link>
      </div>
    </div>
  );
};

export default PostCard;