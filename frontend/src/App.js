import { Routes, Route } from 'react-router-dom';
import { ApplicationForm, OperatorAuth, ApplicationList } from './pages/';

export const App = () => {
	return (
		<Routes>
			<Route path="/" element={<ApplicationForm />} />
			<Route path="/login" element={<OperatorAuth />} />
			<Route path="/application-list" element={<ApplicationList />} />
		</Routes>
	);
};
