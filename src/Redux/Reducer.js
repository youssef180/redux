import { ADDTODO, DELETETASK, DONEORNOT } from "./ActionTypes";

const initialState = {
	tasks: [
		{ description: "wake up", isDone: false, id: Math.random() },
		{ description: "Go for a run", isDone: false, id: Math.random() },
		{ description: "Take a shower", isDone: false, id: Math.random() },
	],
};

const Reducer = (state = initialState, action) => {
	switch (action.type) {
		case DONEORNOT:
			return {
				...state,
				tasks: state.tasks.map((el, i, t) =>
					el.id == action.payload ? { ...el, isDone: !el.isDone } : el,
				),
			};
		case ADDTODO:
			return {
				...state,
				tasks: [
					...state.tasks,
					{ description: action.payload, isDone: false, id: Math.random() },
				],
			};
		case DELETETASK:
			return {
				...state,
				tasks: state.tasks.filter((el, i, t) => el.id != action.payload),
			};
		default:
			return state;
	}
};

export default Reducer;
