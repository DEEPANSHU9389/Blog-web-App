import axios from '../../services/axiosConfig';

export const fetchPostsAPI = async () => {
  const response = await axios.get('/posts');
  return response.data;
};

export const fetchPostByIdAPI = async (id) => {
  const response = await axios.get(`/posts/${id}`);
  return response.data;
};

export const createPostAPI = async (postData) => {
  const response = await axios.post('/posts', postData);
  return response.data;
};

export const updatePostAPI = async ({ id, postData }) => {
  const response = await axios.put(`/posts/${id}`, postData);
  return response.data;
};

export const deletePostAPI = async (id) => {
  const response = await axios.delete(`/posts/${id}`);
  return response.data;
};
