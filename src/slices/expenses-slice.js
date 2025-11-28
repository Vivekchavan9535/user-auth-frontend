import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../config/axios";

export const fetchExpenses = createAsyncThunk(
	"expenses/fetchExpenses",
	async (_, { rejectWithValue }) => {
		try {
			const res = await axios.get("/api/expenses", {
				headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
			});
			return res.data;
		} catch (error) {
			return rejectWithValue(error.response?.data?.error || error.message);
		}
	}
);

export const deleteExpense = createAsyncThunk(
	"expenses/deleteExpense",
	async (id, { rejectWithValue }) => {
		try {
			const res = await axios.delete(`/user/account/expense/${id}`, {
				headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
			});
			return res.data;
		} catch (error) {
			return rejectWithValue(error.response?.data?.error || error.message);
		}
	}
);

export const updateExpense = createAsyncThunk(
	"expenses/updateExpense",
	async ({ editId, formData, resetForm }, { rejectWithValue }) => {
		try {
			const res = await axios.put(`/user/account/expense/${editId}`, formData, {
				headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
			});
			resetForm();
			return res.data;
		} catch (error) {
			return rejectWithValue(error.response?.data?.error || error.message);
		}
	}
);

export const addExpense = createAsyncThunk(
	"expenses/addExpense",
	async ({ formData, resetForm }, { rejectWithValue }) => {
		try {
			const res = await axios.post("/api/expenses", formData, {
				headers: { Authorization: localStorage.getItem("token") },
			});
			resetForm();
			return res.data;
		} catch (error) {
			return rejectWithValue(error.response?.data  || error.message);
		}
	}
);


const expensesSlice = createSlice({
	name: "expenses",
	initialState: {
		data: [],
		loading: false,
		errors: null,
		editId: null,
	},
	reducers: {
		resetExpense: (state) => {
			state.data = [];
			state.errors = null;
			state.loading = false;
			state.editId = null;
		},
		assignEditId: (state, action) => {
			state.editId = action.payload;
		},
	},
	extraReducers: (builder) => {
		builder
			// Fetch
			.addCase(fetchExpenses.pending, (state) => {
				state.loading = true;
				state.errors = null;
			})
			.addCase(fetchExpenses.fulfilled, (state, action) => {
				state.loading = false;
				state.data = action.payload;
			})
			.addCase(fetchExpenses.rejected, (state, action) => {
				state.loading = false;
				state.errors = action.payload;
			})

			// Add
			.addCase(addExpense.fulfilled, (state, action) => {
				state.data.push(action.payload);
				state.errors = null;
			})
			.addCase(addExpense.rejected, (state, action) => {
				state.errors = action.payload;
			})

			// Update
			.addCase(updateExpense.fulfilled, (state, action) => {
				const index = state.data.findIndex((e) => e._id === action.payload._id);
				if (index !== -1) state.data[index] = action.payload;
				state.editId = null;
				state.errors = null;
			})
			.addCase(updateExpense.rejected, (state, action) => {
				state.errors = action.payload;
			})

			// Delete
			.addCase(deleteExpense.fulfilled, (state, action) => {
				state.data = state.data.filter((e) => e._id !== action.payload._id);
				state.errors = null;
			})
			.addCase(deleteExpense.rejected, (state, action) => {
				state.errors = action.payload;
			});
	},
});

export default expensesSlice.reducer;
export const { resetExpense, assignEditId } = expensesSlice.actions;
