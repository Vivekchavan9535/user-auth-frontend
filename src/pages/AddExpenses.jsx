import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addExpense, updateExpense } from "../slices/expenses-slice.js";
import { format } from "date-fns";

export default function AddExpenses() {
	const { data: categoryData } = useSelector((state) => state.category);
	const { data: expenseData, errors, editId } = useSelector(
		(state) => state.expenses
	);
	const dispatch = useDispatch();
	const [form, setForm] = useState({
		title: "",
		expenseDate: "",
		amount: "",
		category: "",
		description: "",
	});

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		const formData = {
			title: form.title,
			expenseDate: form.expenseDate ? new Date(form.expenseDate) : null,
			amount: form.amount ? Number(form.amount) : 0,
			category: form.category,
			description: form.description,
		};
		const resetForm = () => {
			setForm({
				title: "",
				expenseDate: "",
				amount: "",
				category: "",
				description: "",
			});
		};

		if (editId) {
			dispatch(updateExpense({ editId, formData, resetForm }));
		} else {
			dispatch(addExpense({ formData, resetForm }));
		}
	};

	useEffect(() => {
		if (editId) {
			const expense = expenseData.find((ele) => ele._id === editId);
			if (expense) {
				const safeDate =
					expense.expenseDate && !isNaN(new Date(expense.expenseDate))
						? format(new Date(expense.expenseDate), "yyyy-MM-dd")
						: "";
				setForm({
					title: expense.title,
					expenseDate: safeDate,
					amount: expense.amount !== undefined ? String(expense.amount) : "",
					category: expense.category,
					description: expense.description,
				});
			}
		} else {
			setForm({
				title: "",
				expenseDate: "",
				amount: "",
				category: "",
				description: "",
			});
		}
	}, [editId]);

	return (
		<div className="  bg-white shadow-lg rounded-lg p-5">
			<h4 className="text-2xl font-bold text-indigo-600 mb-6 text-center">
				{editId ? "Edit Expense" : "Add Expense"}
			</h4>
			{errors && (
				<p className="text-red-500 text-sm mb-4 text-center">{errors}</p>
			)}
			<form onSubmit={handleSubmit} className="text-black">
				<div>
					<label className="block text-gray-700 font-medium mb-1">Title</label>
					<input
						type="text"
						value={form.title}
						name="title"
						placeholder="Expense title"
						onChange={handleChange}
						className="w-full border  border-black  rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
					/>
				</div>

				<div>
					<label className="block text-gray-700 font-medium mb-1">
						Expense Date
					</label>
					<input
						type="date"
						value={form.expenseDate}
						name="expenseDate"
						onChange={handleChange}
						className="w-full border  border-black  rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
					/>
				</div>

				<div>
					<label className="block text-gray-700 font-medium mb-1">
						Category
					</label>
					<select
						value={form.category}
						name="category"
						onChange={handleChange}
						className="w-full border  border-black  rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
					>
						<option value="">Select Category</option>
						{categoryData.map((ele) => (
							<option key={ele._id} value={ele._id}>
								{ele.name}
							</option>
						))}
					</select>
				</div>

				<div>
					<label className="block text-gray-700 font-medium mb-1">
						Description
					</label>
					<textarea
						name="description"
						value={form.description}
						onChange={handleChange}
						placeholder="Add details..."
						className="w-full border  border-black rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
					></textarea>
				</div>

				<div>
					<label className="block text-gray-700 font-medium mb-1">Amount</label>
					<input
						type="number"
						name="amount"
						value={form.amount}
						onChange={handleChange}
						placeholder="Enter amount"
						className="w-full border border-black rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
					/>
				</div>

				<button
					type="submit"
					className="w-full  bg-indigo-600 mt-3 text-white py-1 rounded-lg hover:bg-indigo-700 transition"
				>
					{editId ? "Update Expense" : "Add Expense"}
				</button>
			</form>
		</div>
	);
}
