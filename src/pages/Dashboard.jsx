import { useContext } from 'react'
import userContext from "../context/userContext"
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUserCategories } from '.././slices/category-slice.js'
import { fetchExpenses } from '.././slices/expenses-slice.js'


export default function Dashboard() {
	const { user } = useContext(userContext);

	const dispatch = useDispatch()

	const { data: categories } = useSelector((state) => {
		return state.category
	})

	const { data: expenses } = useSelector((state) => {
		return state.expenses
	})



	if (!user) {
		return <p>Loading...</p>
	}



	return (
		<>
			<div className="p-10 flex flex-col items-center bg-white rounded-lg text-black mt-10">
				<h1 className="font-bold text-5xl">Dashboard page</h1>
				<h2 className="p-5 text-2xl font-semibold">Welcome {user.username} </h2>

				<div className="flex space-x-6 p-6">
					<div className="flex-1 bg-white shadow-md rounded-lg p-6 text-center">
						<h2 className="text-xl font-semibold text-indigo-600">
							Categories
						</h2>
						<p className="text-2xl font-bold text-gray-800">
							{categories.length}
						</p>
					</div>

					<div className="flex-1 bg-white shadow-md rounded-lg p-6 text-center">
						<h2 className="text-xl font-semibold text-indigo-600">
							Expenses
						</h2>
						<p className="text-2xl font-bold text-gray-800">
							{expenses.length}
						</p>
					</div>
				</div>

			</div>


		</>
	)
}