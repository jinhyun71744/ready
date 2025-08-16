import { queryOptions } from '@tanstack/react-query';
import { fetchPost, fetchPosts } from './posts';

export const postsOptions = {
  all: () =>
    queryOptions({
      queryKey: ['posts'],
      queryFn: fetchPosts,
      staleTime: 1000 * 60,
    }),
  post: (postid: string | undefined) =>
    queryOptions({
      queryKey: ['post', postid],
      queryFn: () => fetchPost(postid),
      enabled: !!postid,
    }),
};
