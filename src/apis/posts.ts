import axiosInstance from './axiosInstance';

interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export const fetchPosts = async (): Promise<Post[]> => {
  const res = await axiosInstance.get('/posts');
  return res.data;
};

export const fetchPost = async (postid: string | undefined): Promise<Post> => {
  const res = await axiosInstance.get(`/posts/${postid}`);
  return res.data;
};
