import { Link, Routes, Route } from 'react-router-dom'
import { useContext, useReducer, useEffect, useState } from 'react';
import './App.css'
import Home from "./pages/Home"
import Register from "./pages/Register"
import Account from "./pages/Account"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import UserContext from './context/userContext'
import UsersList from "./pages/UsersList";
import Categories from './pages/Categories/Categories'
import CategoriesContext from './context/categoriesContext'
import axios from "/src/config/axios.js";
import { useDispatch } from 'react-redux';
import { resetCategory } from './slices/category-slice.js';
import { fetchUserCategories } from './slices/category-slice.js';
import { fetchExpenses } from './slices/expenses-slice.js';
import ProtectedRoute from '../src/components/ProtectedRoute';
import Expenses from "./pages/Expenses"



const categoriesReducer = (state, action) => {

	switch (action.type) {
		case "ADD_CATEGORY": {
			return { ...state, categories: [...state.categories, action.payload] }
		}
		case "SET_CATEGORIES": {
			return { ...state, categories: action.payload }
		}
		case "UPDATE_CATEGORY": {
			const updated = state.categories.map((ele) => ele._id === action.payload._id ? action.payload : ele)
			return { ...state, categories: updated }
		}
		default: {
			return { ...state }
		}
	}

}




function App() {
	const { isLoggedIn, handleLogout, user } = useContext(UserContext)
	const [categoriesState, categoriesDispatch] = useReducer(categoriesReducer, {
		categories: []
	})

	const [editCategory, setEditCategory] = useState(null)
	// console.log(categoriesState);


	const dispatch = useDispatch()


	useEffect(() => {
		if (localStorage.getItem('token')) {
			dispatch(fetchUserCategories())
			dispatch(fetchExpenses())
		}
	}, [dispatch])

	const handleAddCategory = async (values, resetForm) => {
		try {
			const res = await axios.post('/api/categories', values, { headers: { Authorization: localStorage.getItem("token") } })
			categoriesDispatch({ type: "ADD_CATEGORY", payload: res.data })
			dispatch()
		} catch (error) {
			console.log(error.message);

		}
	}


	const handleRemoveCategory = async (id) => {
		const userConfirmaton = window.confirm("Are you sure you want delete category ?")
		if (userConfirmaton) {
			try {
				const res = await axios.delete(`api/categories/${id}`, { headers: { Authorization: localStorage.getItem("token") } })
				const newArr = categoriesState.categories.filter((ele) => ele._id != res.data._id)
				categoriesDispatch({ type: "SET_CATEGORIES", payload: newArr })
			} catch (error) {
				console.log(error.message);
			}
		}
	}

	const handleUpdateCategory = async (id) => {
		const body = window.prompt("")
		if (body) {
			try {
				const res = await axios.put(`/api/categories/${id}`, { name: body }, { headers: { Authorization: localStorage.getItem('token') } })
				categoriesDispatch({ type: "UPDATE_CATEGORY", payload: res.data })
				console.log(res.data)
			} catch (error) {
				console.log(error.message);

			}
		}
	}





	return (
		<div className=" h-screen w-full flex flex-col items-center bg-[#0C2B4E] text-white">

			<div className="p-10">
				<h1 className="text-5xl font-bold">𝐵𝑎𝑙𝑎𝑛𝑐𝑒𝑈𝑝</h1>
			</div>

			<div className="">
				<ul className="flex gap-8 font-bold bg-[#1D546C] p-5 px-8 rounded-full">
					<li><Link to="/">Home</Link></li>
					{(isLoggedIn || localStorage.getItem('token')) && <>

						{(user?.role === "admin" || user?.role === "moderator") && <li><Link to="/dashboard">Dashboard</Link></li>}
						<li><Link to="/account">Account</Link></li>
						{(user?.role === "admin" || user?.role === "moderator") && <li><Link to="/list-users">ListUsers</Link></li>}
						{(user?.role === "admin" || user?.role === "moderator") && <li><Link to="/categories">Categories</Link></li>}
						
						<li><Link to="/expenses">Expense</Link></li>

						<button onClick={() => {
							handleLogout(),
								dispatch(resetCategory())
						}}>Logout</button>
					</>}

					{(!isLoggedIn && !localStorage.getItem('token')) && <>
						<li><Link to='/register'>Register</Link></li>
						<li><Link to="/Login">Login</Link></li>
					</>}

				</ul>
			</div>


			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/login" element={<Login />} />
				<Route path="/register" element={<Register />} />
				<Route path="/dashboard" element={<ProtectedRoute allowedRoles={["admin", "moderator"]}><Dashboard /></ProtectedRoute>} />
				<Route path="/account" element={<Account />} />
				<Route path="/list-users" element={<ProtectedRoute allowedRoles={["admin", "moderator"]}><UsersList /></ProtectedRoute>} />
				<Route path="/categories" element={
					<CategoriesContext.Provider value={{ ...categoriesState, categoriesDispatch, handleAddCategory, handleUpdateCategory, handleRemoveCategory, editCategory, setEditCategory }}>
						<Categories />
					</CategoriesContext.Provider>
				} />


				<Route path="/expenses" element={<Expenses />} />
			</Routes>


		</div>
	)
}

export default App
