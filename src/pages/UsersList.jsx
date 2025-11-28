import { useState, useEffect, useContext } from "react";
import axios from "../config/axios.js";
import userContext from "../context/userContext";

export default function UsersList() {
	const { user } = useContext(userContext);
	const [users, setUsers] = useState([]);

	useEffect(() => {
		const fetchUsersList = async () => {
			try {
				const res = await axios.get("/users", {
					headers: { Authorization: localStorage.getItem("token") },
				});
				setUsers(res.data);
			} catch (error) {
				console.log(error.message);
			}
		};
		fetchUsersList();
	}, []);

	if (!user) {
		return (
			<div className="flex items-center justify-center h-screen">
				<p className="text-lg text-gray-500 animate-pulse">Loading users...</p>
			</div>
		);
	}

	const handleRemove = async (id) => {
		const confirmation = window.confirm("Are you sure?");
		if (confirmation) {
			const email = window.prompt("Enter your email");
			const userEmail = users.find((ele) => ele._id === id);

			if (email === userEmail.email) {
				try {
					const res = await axios.delete(`/user/${id}`, {
						headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
					});
					console.log(res.data);
					const newArr = users.filter((ele) => ele._id !== id);
					setUsers(newArr);
				} catch (error) {
					console.log(error.message);
				}
			} else {
				alert("Email is incorrect");
			}
		}
	};



	return (
		<div className=" text-black font-semibold rounded-lg mt-10 bg-gray-50 p-8">
			<h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">
				Users List
			</h1>
			<div className="overflow-x-auto">
				<table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
					<thead className="bg-indigo-600 text-white">
						<tr>
							<th className="py-3 px-6 text-left">Username</th>
							<th className="py-3 px-6 text-left">Email</th>
							<th className="py-3 px-6 text-left">Role</th>
							{user.role === "admin" && (
								<th className="py-3 px-6 text-center">Action</th>
							)}
						</tr>
					</thead>
					<tbody>
						{users.map((ele) => (
							<tr
								key={ele._id}
								className="border-b hover:bg-gray-50 transition"
							>
								<td className="py-3 px-6">{ele.username}</td>
								<td className="py-3 px-6">{ele.email}</td>
								<td className="py-3 px-6 capitalize">{ele.role}</td>
								{user.role === "admin" && (
									<td className="py-3 px-6 flex justify-center gap-3">
										<button className="px-3 py-1 bg-amber-100 text-black rounded hover:bg-amber-200 transition">
											View
										</button>
										<button
											onClick={() => handleRemove(ele._id)}
											className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
										>
											Delete
										</button>
									</td>
								)}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
