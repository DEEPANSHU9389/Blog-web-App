import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  fetchPostsAPI,
  fetchPostByIdAPI,
  createPostAPI,
  updatePostAPI,
  deletePostAPI,
} from './postsAPI';

const initialState = {
  posts: [],
  currentPost: null,
  isLoading: false,
  error: null,
};

export const getPosts = createAsyncThunk(
  'posts/getPosts',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchPostsAPI();
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const getPostById = createAsyncThunk(
  'posts/getPostById',
  async (id, { rejectWithValue }) => {
    try {
      return await fetchPostByIdAPI(id);
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (postData, { rejectWithValue }) => {
    try {
      return await createPostAPI(postData);
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const updatePost = createAsyncThunk(
  'posts/updatePost',
  async ({ id, postData }, { rejectWithValue }) => {
    try {
      return await updatePostAPI({ id, postData });
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const deletePost = createAsyncThunk(
  'posts/deletePost',
  async (id, { rejectWithValue }) => {
    try {
      return await deletePostAPI(id);
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    clearCurrentPost(state) {
      state.currentPost = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // getPosts
      .addCase(getPosts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getPosts.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.posts = payload;
      })
      .addCase(getPosts.rejected, (state, { payload }) => {
        state.isLoading = false;
        state.error = payload;
      })

      // getPostById
      .addCase(getPostById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getPostById.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.currentPost = payload;
      })
      .addCase(getPostById.rejected, (state, { payload }) => {
        state.isLoading = false;
        state.error = payload;
      })

      // createPost
      .addCase(createPost.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createPost.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.posts.unshift(payload);
      })
      .addCase(createPost.rejected, (state, { payload }) => {
        state.isLoading = false;
        state.error = payload;
      })

      // updatePost
      .addCase(updatePost.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updatePost.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.posts = state.posts.map((p) =>
          p._id === payload._id ? payload : p
        );
        if (state.currentPost?._id === payload._id) {
          state.currentPost = payload;
        }
      })
      .addCase(updatePost.rejected, (state, { payload }) => {
        state.isLoading = false;
        state.error = payload;
      })

      // deletePost
      .addCase(deletePost.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deletePost.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.posts = state.posts.filter((p) => p._id !== payload._id);
      })
      .addCase(deletePost.rejected, (state, { payload }) => {
        state.isLoading = false;
        state.error = payload;
      });
  },
});

export const { clearCurrentPost } = postsSlice.actions;
export default postsSlice.reducer;
