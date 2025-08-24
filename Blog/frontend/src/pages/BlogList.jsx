import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getPosts } from '../features/posts/postsSlice';
import Loader from '../components/Loader';
import Card from '../components/Card';
import { Link } from 'react-router-dom';

export default function BlogList() {
  const dispatch = useDispatch();
  const { posts, isLoading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(getPosts());
  }, [dispatch]);

  if (isLoading) return <Loader className="mx-auto mt-10" />;
  if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">All Blogs</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link key={post._id} to={`/blogs/${post._id}`}>
            <Card title={post.title} className="h-full">
              <p className="text-gray-700">
                {post.content.replace(/<[^>]+>/g, '').substring(0, 100)}...
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
