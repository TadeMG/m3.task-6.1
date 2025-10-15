const initialUserState = {
	email: null,
	password: null,
};

export const operatorReducer = (state = initialUserState, action) => {
	switch (action.type) {
		case 'SET_OPERATOR':
			return {
				...state,
				...action.payload,
			};
		case 'LOGOUT':
			return initialUserState;
		default:
			return state;
	}
};
