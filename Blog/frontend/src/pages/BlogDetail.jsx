import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getPostById, clearCurrentPost } from '../features/posts/postsSlice';
import Loader from '../components/Loader';
import { useParams } from 'react-router-dom';

export default function BlogDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentPost, isLoading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(getPostById(id));
    return () => {
      dispatch(clearCurrentPost());
    };
  }, [dispatch, id]);

  if (isLoading) return <Loader className="mx-auto mt-10" />;
  if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;
  if (!currentPost) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-4">{currentPost.title}</h1>
      <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: currentPost.content }}
      />
    </div>
  );
}
