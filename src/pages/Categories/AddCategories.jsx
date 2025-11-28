
import { useFormik } from "formik"
import { useContext } from 'react'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addCategory, updateCategory } from '../../slices/category-slice.js'


export default function AddCategories() {
	const dispatch = useDispatch();
	const { data, errors, editId } = useSelector((state) => {
		return state.category
	})

	const formik = useFormik({
		initialValues: {
			name: ""
		},
		onSubmit: async (values, { resetForm }) => {
			if (editId) {
				dispatch(updateCategory({
					editId: editId,
					formData: values,
					handleReset: resetForm
				}))
			} else {
				dispatch(addCategory(values))
				resetForm()
			}

		}
	})



	useEffect(() => {
		if (editId) {
			const category = data.find((ele) => ele._id == editId)
			formik.setValues({ name: category?.name })
		}else{
			formik.setValues({name:""})
		}
	}, [editId])

	return (
		<div className="flex flex-col p-10 items-center ">
			<h2 className="text-3xl font-bold p-3">{editId ? "Edit" : "Add"} Categories</h2>
			<form className="border rounded-lg p-5  bg-[#1D546C] " onSubmit={formik.handleSubmit}>
				<div className="border rounded-lg">
					<input className="px-5 py-2" type="text" placeholder="Enter Category Name" name="name" value={formik.values.name} onChange={formik.handleChange} />
				</div>
				<div className="flex justify-center p-5">
					<input className="border w-15 p-1 rounded-lg bg-[#F4F4F4] text-black font-semibold" type="submit" value="Add" />
				</div>
			</form>
		</div>
	)
}