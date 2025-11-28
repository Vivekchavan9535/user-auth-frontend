import { useReducer, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import UserContext from '../context/userContext'
import axios from "../config/axios.js"
import { useDispatch } from 'react-redux'
import { fetchUserCategories } from '../slices/category-slice.js';
import { fetchExpenses } from '../slices/expenses-slice.js';

const userReducer = (state, action) => {
	switch (action.type) {
		case "LOGIN": {
			return { ...state, isLoggedIn: true, user: action.payload, serverErrors: "" }
		}
		case "LOGOUT": {
			return { ...state, isLoggedIn: false, user: null }
		}
		case "SERVER_ERRORS": {
			return { ...state, serverErrors: action.payload }
		}

		default: {
			return { ...state }
		}
	}
}




export default function AuthProvider(props) {
	const [userState, userDispatch] = useReducer(userReducer, {
		user: null,
		isLoggedIn: false,
		serverErrors: ""
	})

	const reduxDispatch = useDispatch()


	useEffect(() => {
		if (localStorage.getItem("token")) {
			const fetchUser = async () => {
				try {
					const userResponse = await axios.get('/user/account', { headers: { Authorization: localStorage.getItem("token") } })
					userDispatch({ type: "LOGIN", payload: userResponse.data })
				} catch (error) {
					console.log(error.message);
				}

			}
			fetchUser()
		}
	}, [])

	const navigate = useNavigate()


	const handleRegister = async (formData, resetForm) => {
		try {
			const res = await axios.post('/user/register', formData)
			console.log(res.data);
			alert('Successfully Registered')
			resetForm()
			navigate("/login")

		} catch (error) {
			console.log(error.message);

		}
	}


	const handleLogin = async (formData, resetForm) => {
		try {
			const res = await axios.post('/user/login', formData)
			localStorage.setItem('token', res.data.token)

			const userResponse = await axios.get('/user/account', { headers: { Authorization: localStorage.getItem('token') } })
			console.log(userResponse.data);

			console.log(res.data.token);
			alert('Successfully LoggedIn')

			resetForm()
			userDispatch({ type: "LOGIN", payload: userResponse.data })
			reduxDispatch(fetchUserCategories())
			reduxDispatch(fetchExpenses())
			navigate("/dashboard")

		} catch (err) {
			userDispatch({ type: "SERVER_ERRORS", payload: err.response.data.error })
			console.log(err.response.data.error);

		}
	}


	const handleLogout = () => {
		localStorage.removeItem("token")
		userDispatch({ type: "LOGOUT" })
		alert("user logged out")
		navigate('/')

	}

	return (
		<div>
			<UserContext.Provider value={{ ...userState, userDispatch, handleRegister, handleLogin, handleLogout }}>
				{props.children}
			</UserContext.Provider>

		</div>
	)
}