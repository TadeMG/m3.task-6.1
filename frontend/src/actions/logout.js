import { request } from '../utils/request';

export const logout = () => {
	request('/logout', 'POST');

	return {
		type: 'LOGOUT',
	};
};
