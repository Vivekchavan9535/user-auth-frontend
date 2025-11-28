import { useSelector, useDispatch } from "react-redux";
import { format } from "date-fns";
import { deleteExpense, assignEditId } from "../slices/expenses-slice.js";

export default function ExpenseTable() {
	const { data } = useSelector((state) => state.expenses);
	const categoryData = useSelector((state) => state.category.data);
	const dispatch = useDispatch();

	const handleDelete = (id) => {
		const confirmDelete = window.confirm("Are you sure?");
		if (confirmDelete) {
			dispatch(deleteExpense(id));
		}
	};

	return (
		<div className="">
			<div className="overflow-x-auto">
				<table className="min-w-full bg-white shadow-lg rounded-lg overflow-hidden">
					<thead className="bg-indigo-600 text-white">
						<tr>
							<th className="py-3 px-6 text-left">#</th>
							<th className="py-3 px-6 text-left">Title</th>
							<th className="py-3 px-6 text-left">Expense Date</th>
							<th className="py-3 px-6 text-left">Amount</th>
							<th className="py-3 px-6 text-left">Description</th>
							<th className="py-3 px-6 text-left">Category</th>
							<th className="py-3 px-6 text-center">Actions</th>
						</tr>
					</thead>
					<tbody>
						{data.map((ele, i) => (
							<tr
								key={ele._id}
								className="border-b hover:bg-gray-50 transition"
							>
								<td className="py-3 px-6">{i + 1}</td>
								<td className="py-3 px-6 font-semibold text-gray-700">
									{ele.title}
								</td>
								<td className="py-3 px-6">
									{format(new Date(ele.expenseDate || new Date()), "dd/MM/yyyy")}
								</td>
								<td className="py-3 px-6 text-green-600 font-bold">
									₹{ele.amount}
								</td>
								<td className="py-3 px-6 text-gray-600">{ele.description}</td>
								<td className="py-3 px-6 text-indigo-500 font-medium">
									{categoryData.find((cat) => cat._id === ele.category)?.name}
								</td>
								<td className="py-3 px-6 flex justify-center gap-3">
									<button
										onClick={() => handleDelete(ele._id)}
										className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
									>
										Delete
									</button>
									<button
										onClick={() => dispatch(assignEditId(ele._id))}
										className="px-3 py-1 bg-yellow-400 text-black rounded hover:bg-yellow-500 transition"
									>
										Edit
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
