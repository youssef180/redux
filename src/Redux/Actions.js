import { ADDTODO, DELETETASK, DONEORNOT } from "./ActionTypes";

export const doneornot = (payload) => {
	return {
		type: DONEORNOT,
		payload,
	};
};
export const addtodo = (payload) => {
	return {
		type: ADDTODO,
		payload,
	};
};
export const deletetask = (payload) => {
	return {
		type: DELETETASK,
		payload,
	};
};
