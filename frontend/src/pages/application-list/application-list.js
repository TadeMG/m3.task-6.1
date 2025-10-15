import { useEffect, useState } from 'react';
import styles from './application-list.module.css';
import { request } from '../../utils/request';
import { useNavigate } from 'react-router-dom';
import { isAuthenticated } from '../../utils/auth';
import { useDispatch } from 'react-redux';
import { logout } from '../../actions/logout';

export const ApplicationList = () => {
	const [applications, setApplications] = useState([]);
	const dispatch = useDispatch();
	const navigate = useNavigate();

	useEffect(() => {
		if (!isAuthenticated()) {
			navigate('/login', { replace: true });
			return;
		}

		request(`/applications`, 'GET').then((applications) => {
			setApplications(applications);
		});
	}, [navigate]);

	const onLogout = () => {
		dispatch(logout());
		sessionStorage.removeItem('operatorData');
		navigate('/login', { replace: true });
	};

	return (
		<div className={styles.list_container}>
			<button className={styles.logout_button} onClick={onLogout}>
				Выйти из аккаунта
			</button>
			<h1 className={styles.title}>Заявки с формы</h1>
			<table className={styles.table}>
				<thead>
					<tr className={styles.table_header_row}>
						<th className={styles.table_header_cell}>Дата отправки</th>
						<th className={styles.table_header_cell}>ФИО</th>
						<th className={styles.table_header_cell}>Телефон</th>
						<th className={styles.table_header_cell}>Проблема</th>
					</tr>
				</thead>
				<tbody>
					{applications.map(
						({
							id,
							fullName,
							phoneNumber,
							problemDescription,
							publishedAt,
						}) => {
							return (
								<tr className={styles.table_data_row} key={id}>
									<td className={styles.table_data_cell}>
										{publishedAt}
									</td>
									<td className={styles.table_data_cell}>{fullName}</td>
									<td className={styles.table_data_cell}>
										{phoneNumber}
									</td>
									<td className={styles.table_data_cell}>
										{problemDescription}
									</td>
								</tr>
							);
						},
					)}
				</tbody>
			</table>
		</div>
	);
};
