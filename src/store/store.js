import { configureStore } from '@reduxjs/toolkit';
import categoryReducer from '../slices/category-slice'
import expensesReducer from "../slices/expenses-slice";
import usersSlice from "../slices/users-slice";


const createStore = () => {
	return configureStore({
		reducer: {
			category:categoryReducer,
			expenses:expensesReducer,
			users:usersSlice
		}
	})
}

export default createStore;		