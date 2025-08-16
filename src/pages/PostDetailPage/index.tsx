import { postsOptions } from '@/apis/posts.queryOptions';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';

const PostDetailPage = () => {
  const { postid } = useParams();
  // const navigate = useNavigate();

  const { data: post, isPending, isError } = useQuery(postsOptions.post(postid));

  if (isPending) return <div>로딩중...</div>;
  if (!post) return <div>포스트를 찾을 수 없습니다.</div>;
  if (isError) return <div>포스트를 불러오는데 실패했습니다.</div>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <p>작성일: {post.createdAt}</p>
      <p>수정일: {post.updatedAt}</p>
    </div>
  );
};

export default PostDetailPage;
