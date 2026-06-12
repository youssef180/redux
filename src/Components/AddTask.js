import { useState } from "react";
import { useDispatch } from "react-redux";
import { addtodo } from "../Redux/Actions";

const AddTask = () => {
	const [todo, setTodo] = useState("");
	const [hover, setHover] = useState(false);
	const dispatch = useDispatch();

	const handleAdd = () => {
		if (todo.trim() === "") {
			alert("Empty Field");
		} else {
			dispatch(addtodo(todo));
			setTodo("");
		}
	};

	const styles = {
		container: {
			display: "flex",
			gap: "10px",
			marginBottom: "15px",
		},

		input: {
			flex: 1,
			padding: "10px 15px",
			borderRadius: "20px",
			border: "none",
			outline: "none",
			fontSize: "14px",
			fontFamily: "Poppins, sans-serif",
			background: "rgba(255,255,255,0.2)",
			color: "white",
			backdropFilter: "blur(5px)",
			boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
		},

		button: {
			padding: "10px 18px",
			borderRadius: "20px",
			border: "none",
			cursor: "pointer",
			fontWeight: "600",
			fontSize: "14px",
			color: "white",
			background: hover
				? "linear-gradient(135deg, #00bcd4, #00ffcc)"
				: "linear-gradient(135deg, #667eea, #764ba2)",
			transform: hover ? "scale(1.08)" : "scale(1)",
			transition: "all 0.2s ease",
			boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
		},
	};

	return (
		<div style={styles.container}>
			<input
				style={styles.input}
				value={todo}
				type='text'
				placeholder='✍️ Add a new task...'
				onChange={(e) => setTodo(e.target.value)}
			/>

			<button
				style={styles.button}
				onMouseEnter={() => setHover(true)}
				onMouseLeave={() => setHover(false)}
				onClick={handleAdd}
			>
				Add
			</button>
		</div>
	);
};

export default AddTask;
