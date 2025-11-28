import { useFormik } from "formik";
import { useContext } from 'react'
import UserContext from '../context/userContext'

export default function Login() {

	const { handleLogin, serverErrors } = useContext(UserContext)

	const formik = useFormik({
		initialValues: {
			email: "",
			password: ''
		},
		onSubmit: (values, { resetForm }) => {
			handleLogin(values, resetForm)
		}
	})


	return (
		<>
			<div className="bg-white rounded-lg h-50 w-80 mt-5">
				<h1>Login Form</h1>
				{serverErrors && <p style={{ color: 'red' }}>{serverErrors}</p>}
				<form onSubmit={formik.handleSubmit} className="flex justify-center items-center flex-col gap-4">
					<div>
						<input className="border-2 rounded border-black text-black px-4" type="text" name="email" value={formik.values.email} onChange={formik.handleChange} placeholder="Enter Email" />
					</div>
					<div>
						<input className="border-2 rounded border-black text-black px-4" type="password" name="password" value={formik.values.password} onChange={formik.handleChange} placeholder="Enter Password" />
					</div>
					<input className="bg-blue-500 rounded px-4 py-1" type="submit" value="Login" />
				</form>
			</div>
		</>

	)
}