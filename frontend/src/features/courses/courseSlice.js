import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../api/axios';

export const fetchCourses = createAsyncThunk('courses/fetchCourses', async () => {
  const res = await API.get('/courses');
  return res.data;
});

export const createCourse = createAsyncThunk('courses/createCourse', async (data) => {
  const res = await API.post('/teacher/courses', data);
  return res.data;
});

const courseSlice = createSlice({
  name: 'courses',
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchCourses.fulfilled, (state, action) => {
      state.list = action.payload;
    });
    builder.addCase(createCourse.fulfilled, (state, action) => {
      state.list.push(action.payload);
    });
  }
});

export default courseSlice.reducer;
