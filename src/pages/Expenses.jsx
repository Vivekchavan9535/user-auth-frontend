import ExpensesTable from "../components/ExpensesTable";
import AddExpenses from "./AddExpenses";

export default function Expenses() {
	return (
		<div className="flex p-5">
			<AddExpenses/>
			<ExpensesTable />
		</div>
	);
}