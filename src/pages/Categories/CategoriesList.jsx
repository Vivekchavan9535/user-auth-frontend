import axios from '/src/config/axios.js'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUserCategories, removeCategory, assignEditId, resetEditId } from '/src/slices/category-slice.js'

export default function CategoriesList() {
	const dispatch = useDispatch();
	const { data, errors, editId } = useSelector((state) => state.category);

	const handleUpdateCategory = (id) => {
		dispatch(assignEditId(id));
	};

	useEffect(() => {
		return () => {
			dispatch(assignEditId(null));
		};
	}, []);

	const handleCancel = () => {
		dispatch(resetEditId());
	};

	return (
		<div className="p-10">
			<h2 className="text-3xl font-bold text-indigo-600 mb-6">Categories List</h2>
			<div className="overflow-x-auto">
				<table className="min-w-full bg-white shadow-lg rounded-lg overflow-hidden">
					<thead className="bg-indigo-600 text-white">
						<tr>
							<th className="py-3 px-6 text-left">Name</th>
							<th className="py-3 px-6 text-center">Action</th>
						</tr>
					</thead>
					<tbody>
						{data.map((ele) => (
							<tr
								key={ele._id}
								className="border-b hover:bg-gray-50 transition"
							>
								<td className="py-3 px-6 font-semibold text-gray-700">
									{ele.name}
								</td>
								<td className="py-3 px-6">
									<div className="flex gap-3 justify-center">
										<button
											className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
											onClick={() => {
												const userConfirmaton = window.confirm("Are you sure ?");
												if (userConfirmaton) {
													dispatch(removeCategory(ele._id));
												}
											}}
										>
											Delete
										</button>

										<button
											className="px-3 py-1 bg-yellow-400 text-black rounded hover:bg-yellow-500 transition"
											onClick={() => handleUpdateCategory(ele._id)}
										>
											Edit
										</button>

										{ele._id === editId && (
											<button
												className="px-3 py-1 bg-gray-300 text-black rounded hover:bg-gray-400 transition"
												onClick={handleCancel}
											>
												Cancel
											</button>
										)}
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
