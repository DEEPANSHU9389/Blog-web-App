import React, { useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import { useDispatch, useSelector } from 'react-redux';
import { getPosts } from '../features/posts/postsSlice';
import Loader from '../components/Loader';
import Card from '../components/Card';
import { Link } from 'react-router-dom';

export default function Profile() {
  const { user, loadUser, isLoading: authLoading } = useAuth();
  const dispatch = useDispatch();
  const { posts, isLoading: postsLoading } = useSelector((state) => state.posts);

  useEffect(() => {
    if (!user) loadUser();
    dispatch(getPosts());
  }, [loadUser, user, dispatch]);

  if (authLoading || postsLoading) return <Loader className="mx-auto mt-10" />;
  if (!user) return <p className="text-red-500 text-center mt-10">Please log in.</p>;

  const userPosts = posts.filter((p) => p.authorId === user._id);

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-md mx-auto mb-8">
        <h2 className="text-2xl font-semibold mb-2">Profile</h2>
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </Card>

      <h3 className="text-xl font-semibold mb-4">Your Posts</h3>
      {userPosts.length === 0 ? (
        <p>You haven't written any posts yet.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {userPosts.map((post) => (
            <Link key={post._id} to={`/blogs/${post._id}`}>
              <Card title={post.title}>
                <p>{post.content.replace(/<[^>]+>/g, '').substring(0, 100)}...</p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
