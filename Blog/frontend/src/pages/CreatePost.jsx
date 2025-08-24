import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useDispatch, useSelector } from 'react-redux';
import { createPost } from '../features/posts/postsSlice';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import Loader from '../components/Loader';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.posts);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(createPost({ title, content }));
    if (result.meta.requestStatus === 'fulfilled') {
      navigate(`/blogs/${result.payload._id}`);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Create New Post</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700">Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div>
            <label className="block text-gray-700">Content</label>
            <ReactQuill
              value={content}
              onChange={setContent}
              modules={{
                toolbar: [
                  ['bold', 'italic'],
                  ['link', 'image'],
                  [{ list: 'ordered' }, { list: 'bullet' }],
                ],
              }}
              formats={['bold', 'italic', 'link', 'image', 'list', 'bullet']}
            />
          </div>
          {error && <p className="text-red-500">{error}</p>}
          <Button type="submit" variant="primary" disabled={isLoading}>
            {isLoading ? 'Publishing...' : 'Publish'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
