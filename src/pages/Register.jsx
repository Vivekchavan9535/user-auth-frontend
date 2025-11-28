import { useFormik } from "formik";
import { useContext } from 'react'
import UserContext from '../context/userContext'

export default function Register() {
	const { handleRegister } = useContext(UserContext)
	const formik = useFormik({
		initialValues: {
			username: "",
			email: "",
			password: ''
		},
		onSubmit: (values, { resetForm }) => {
			handleRegister(values, resetForm)
		}
	})
	return (
		<div className="bg-white rounded-lg h-50 w-80 mt-5">
			<h1>Register page</h1>
			<form className="flex justify-center items-center flex-col gap-4" onSubmit={formik.handleSubmit} >
				<div>
					<input className="border-2 rounded border-black text-black px-4" type="text" name="username" value={formik.values.username} onChange={formik.handleChange} placeholder="Enter Username" />
				</div>
				<div>
					<input className="border-2 rounded border-black text-black px-4" type="text" name="email" value={formik.values.email} onChange={formik.handleChange} placeholder="Enter Email" />
				</div>
				<div>
					<input className="border-2 rounded border-black text-black px-4"  type="password" name="password" value={formik.values.password} onChange={formik.handleChange} placeholder="Enter Password" />
				</div>
				<input className="bg-blue-500 px-4 py-1 rounded" type="submit" value="Register" />
			</form>
		</div>
	)
}