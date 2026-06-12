import { useSelector } from "react-redux";
import Task from "./Task";
import { useState } from "react";

const ListTask = () => {
	const tasks = useSelector((state) => state.tasks);
	const [filterTask, setFilterTask] = useState("all");

	const styles = {
		container: {
			marginTop: "15px",
		},

		filterBar: {
			display: "flex",
			justifyContent: "center",
			gap: "10px",
			marginBottom: "15px",
		},

		btn: {
			padding: "8px 14px",
			borderRadius: "20px",
			border: "none",
			cursor: "pointer",
			fontWeight: "600",
			fontSize: "13px",
			color: "white",
			background: "rgba(255,255,255,0.2)",
			backdropFilter: "blur(5px)",
			transition: "0.2s",
		},

		activeBtn: {
			background: "linear-gradient(135deg, #00c9ff, #92fe9d)",
			color: "#000",
			transform: "scale(1.05)",
		},

		list: {
			display: "flex",
			flexDirection: "column",
			gap: "10px",
		},

		empty: {
			textAlign: "center",
			color: "white",
			opacity: 0.7,
			marginTop: "10px",
			fontStyle: "italic",
		},
	};

	const filteredTasks =
		filterTask === "all"
			? tasks
			: filterTask === "done"
				? tasks.filter((el) => el.isDone)
				: tasks.filter((el) => !el.isDone);

	return (
		<div style={styles.container}>
			{/* Filter Buttons */}
			<div style={styles.filterBar}>
				<button
					style={{
						...styles.btn,
						...(filterTask === "all" ? styles.activeBtn : {}),
					}}
					onClick={() => setFilterTask("all")}
				>
					All
				</button>

				<button
					style={{
						...styles.btn,
						...(filterTask === "done" ? styles.activeBtn : {}),
					}}
					onClick={() => setFilterTask("done")}
				>
					Done
				</button>

				<button
					style={{
						...styles.btn,
						...(filterTask === "notdone" ? styles.activeBtn : {}),
					}}
					onClick={() => setFilterTask("notdone")}
				>
					Not Done
				</button>
			</div>

			{/* Task List */}
			<div style={styles.list}>
				{filteredTasks.length > 0 ? (
					filteredTasks.map((el) => <Task key={el.id} el={el} />)
				) : (
					<p style={styles.empty}>No tasks found 👀</p>
				)}
			</div>
		</div>
	);
};

export default ListTask;
