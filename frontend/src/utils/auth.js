export function isAuthenticated() {
	try {
		const operatorData = sessionStorage.getItem('operatorData');

		if (!operatorData) {
			return false;
		}

		const operator = JSON.parse(operatorData);

		return !!(operator && (operator._id || operator.email));
	} catch (e) {
		return false;
	}
}
