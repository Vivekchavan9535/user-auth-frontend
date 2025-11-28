import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from '../config/axios'

export const fetchUserCategories = createAsyncThunk("users/fetchUserCategories", async (undefined, { rejectWithValue }) => {
	try {
		const res = await axios.get('/api/categories', { headers: { Authorization: localStorage.getItem('token') } })
		console.log(res.data);
		return res.data
	} catch (error) {
		return rejectWithValue(error.message)
	}
})

export const addCategory = createAsyncThunk('users/addCategory', async (formData, { rejectWithValue }) => {
	try {
		const res = await axios.post('/api/categories', formData, { headers: { Authorization: localStorage.getItem('token') } })
		console.log(res.data);
		return res.data
	} catch (error) {
		return rejectWithValue(error.message)
	}
})

export const removeCategory = createAsyncThunk('users/removeCategory', async (id, { rejectWithValue }) => {
	try {
		const res = await axios.delete(`/api/categories/${id}`, { headers: { Authorization: localStorage.getItem('token') } })
		console.log(res.data);
		return res.data
	} catch (error) {
		return rejectWithValue(error.message)
	}
})

export const updateCategory = createAsyncThunk('users/updateCategory', async ({ editId, formData, handleReset }, { rejectWithValue }) => {
	try {
		const res = await axios.put(`/api/categories/${editId}`, formData, {
			headers: {
				Authorization: localStorage.getItem('token')
			}
		});
		console.log(res.data)
		handleReset()
		return res.data

	} catch (error) {
		return rejectWithValue(error.message)
	}
})


const categorySlice = createSlice({
	name: "category",
	initialState: {
		data: [],
		errors: null,
		loading: false,
		editId: null
	},
	reducers: {
		resetCategory: (state) => {
			state.data = [],
				state.errors = null,
				state.loading = false
		},
		assignEditId: (state, action) => {
			state.editId = action.payload;
		},
		resetEditId: (state) => {
			state.editId = null
		}
	},
	extraReducers: (builder) => {
		builder.addCase(fetchUserCategories.fulfilled, (state, action) => {
			state.data = action.payload;
		})
			.addCase(addCategory.fulfilled, (state, action) => {
				state.data.push(action.payload)
			})
			.addCase(removeCategory.fulfilled, (state, action) => {
				// state.data = state.data.filter((category) => category._id !== action.payload._id)
				const idx = state.data.findIndex((ele) => ele.id == action.payload._id);
				state.data.splice(idx, 1)
			})
			.addCase(updateCategory.fulfilled, (state, action) => {
				const idx = state.data.findIndex((ele) => ele._id == action.payload._id)
				state.data[idx] = action.payload

				state.editId = null;
			})
	}
})

export const { resetCategory, assignEditId,resetEditId} = categorySlice.actions;
export default categorySlice.reducer;