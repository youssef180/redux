import { useDispatch } from "react-redux";
import { deletetask, doneornot } from "../Redux/Actions";
import { useState } from "react";

const Task = ({ el }) => {
	const dispatch = useDispatch();

	const [hoverDelete, setHoverDelete] = useState(false);
	const [hoverToggle, setHoverToggle] = useState(false);

	const styles = {
		card: {
			background: "linear-gradient(135deg, #1f4037, #99f2c8)",
			borderRadius: "16px",
			padding: "18px 22px",
			margin: "12px 0",
			display: "flex",
			justifyContent: "space-between",
			alignItems: "center",
			boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
			color: "white",
			borderLeft: el.isDone ? "8px solid #00ff9d" : "8px solid #ffcc00",
			transition: "0.3s ease",
		},

		textContainer: {
			display: "flex",
			flexDirection: "column",
		},

		text: {
			fontSize: "20px",
			fontWeight: "700",
			fontFamily: "'Poppins', sans-serif",
			letterSpacing: "0.5px",
			textDecoration: el.isDone ? "line-through" : "none",
			opacity: el.isDone ? 0.6 : 1,
			margin: 0,
		},

		status: {
			fontSize: "13px",
			marginTop: "6px",
			fontStyle: "italic",
			color: el.isDone ? "#00ff9d" : "#fff176",
		},

		btnGroup: {
			display: "flex",
			gap: "10px",
		},

		btn: {
			border: "none",
			padding: "9px 15px",
			borderRadius: "25px",
			cursor: "pointer",
			fontWeight: "600",
			fontSize: "14px",
			color: "white",
			transform: "scale(1)",
			transition: "all 0.2s ease",
		},

		deleteBtn: {
			background: hoverDelete
				? "linear-gradient(135deg, #ff0000, #990000)"
				: "linear-gradient(135deg, #ff416c, #ff4b2b)",
			transform: hoverDelete ? "scale(1.1)" : "scale(1)",
		},

		toggleBtn: {
			background: el.isDone
				? hoverToggle
					? "linear-gradient(135deg, #555, #222)"
					: "linear-gradient(135deg, #999, #555)"
				: hoverToggle
					? "linear-gradient(135deg, #00bcd4, #00ffcc)"
					: "linear-gradient(135deg, #00c9ff, #92fe9d)",
			transform: hoverToggle ? "scale(1.1)" : "scale(1)",
		},
	};

	return (
		<div style={styles.card}>
			<div style={styles.textContainer}>
				<h2 style={styles.text}>{el.description}</h2>
				<span style={styles.status}>
					{el.isDone ? "✔ Completed" : "⏳ In progress"}
				</span>
			</div>

			<div style={styles.btnGroup}>
				<button
					style={{ ...styles.btn, ...styles.deleteBtn }}
					onMouseEnter={() => setHoverDelete(true)}
					onMouseLeave={() => setHoverDelete(false)}
					onClick={() => dispatch(deletetask(el.id))}
				>
					Delete
				</button>

				<button
					style={{ ...styles.btn, ...styles.toggleBtn }}
					onMouseEnter={() => setHoverToggle(true)}
					onMouseLeave={() => setHoverToggle(false)}
					onClick={() => dispatch(doneornot(el.id))}
				>
					{el.isDone ? "Undo" : "Done"}
				</button>
			</div>
		</div>
	);
};

export default Task;
