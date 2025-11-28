import axios from '/src/config/axios.js'
import { useEffect, useState } from 'react'
import CategoriesList from './CategoriesList'
import AddCategories from './AddCategories'

export default function Categories() {

	return (
		<>
			<div className="flex gap-10">
				<CategoriesList />
				<AddCategories />
			</div>
		</>

	)
}