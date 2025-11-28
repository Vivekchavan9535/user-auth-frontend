export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-10">
      <h1 className="text-4xl font-bold text-indigo-50 mb-4">
        Expense Tracker
      </h1>
      <p className="text-white text-center max-w-md mb-8">
        Track your spending, manage budgets, and stay on top of your finances.
      </p>

      <div className="flex space-x-4">
        <button className="px-6 py-2 bg-black text-white rounded-lg shadow hover:bg-indigo-700 transition">
          Get Started
        </button>
        <button className="px-6 py-2 bg-black border border-gray-300 rounded-lg shadow hover:bg-indigo-700 transition">
          Learn More
        </button>
      </div>

      <footer className="absolute bottom-4 text-sm text-gray-400">
        © {new Date().getFullYear()} Expense Tracker
      </footer>
    </div>
  );
}
