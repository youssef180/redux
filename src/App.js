import "./App.css";
import AddTask from "./Components/AddTask";
import ListTask from "./Components/ListTask";

function App() {
	const styles = {
		page: {
			minHeight: "100vh",
			display: "flex",
			justifyContent: "center",
			alignItems: "center",
			background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
		},

		container: {
			width: "420px",
			padding: "25px",
			borderRadius: "20px",
			background: "rgba(255, 255, 255, 0.1)",
			backdropFilter: "blur(10px)",
			boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
		},

		title: {
			textAlign: "center",
			color: "white",
			fontFamily: "Poppins, sans-serif",
			marginBottom: "20px",
			letterSpacing: "1px",
		},
	};

	return (
		<div style={styles.page}>
			<div style={styles.container}>
				<h1 style={styles.title}>✨ My Todo List</h1>

				<AddTask />
				<ListTask />
			</div>
		</div>
	);
}

export default App;
