import { postsOptions } from '@/apis/posts.queryOptions';
import { getPath, ROUTE_PATH } from '@/constants/route';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  const { data: posts = [], isPending } = useQuery(postsOptions.all());

  // if (!posts) return;
  if (isPending) return;

  return (
    <div>
      <h1 className='text-3xl font-bold'>READY</h1>
      <button onClick={() => navigate(ROUTE_PATH.WRITE)}>글쓰기</button>
      <div>
        {posts.map((post) => (
          <div key={post.id} onClick={() => navigate(getPath.post(post.id))}>
            {post.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
