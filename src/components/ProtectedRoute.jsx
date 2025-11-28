import { useContext } from "react";
import UserContext from '../context/userContext'
import { Navigate } from "react-router-dom"

export default function ProtectedRoute({ children, allowedRoles }) {
	const { user, isLoggedIn } = useContext(UserContext);
	const token = localStorage.getItem('token');


	if (!token && !isLoggedIn) {
		return <Navigate to="/login" />
	}else if(token && allowedRoles.includes(user?.role)){
		return children;
	}else if(token && !allowedRoles.includes(user?.role)){
		return <h2>Un-Authorized</h2>
	}else{
		return <Navigate to="/login"/>
	}

}