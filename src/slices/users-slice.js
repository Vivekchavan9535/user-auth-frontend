import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from '../config/axios'

export const fetchUsers = createAsyncThunk("users/fetchUsers", async (undefined, { rejectWithValue }) => {
	try {
		const res = await axios.get('/api/users', { headers: { Authorization: localStorage.getItem('token') } })
		console.log(res.data);
		return res.data
	} catch (error) {
		return rejectWithValue(error.message)
	}
})


const usersSlice = createSlice({
	name: "category",
	initialState: {
		data: [],
		errors: null,
		loading: false,
	},
	reducers: {},
	extraReducers: (builder) => {
		builder.addCase(fetchUsers.fulfilled, (state, action) => {
			state.data = action.payload;
		})
	}
})

export default usersSlice.reducer;