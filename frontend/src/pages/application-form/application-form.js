import { useState } from 'react';
import styles from './application-form.module.css';
import { request } from '../../utils/request';
import * as yup from 'yup';

const applicationFormSchema = yup.object().shape({
	fullName: yup.string().required('Заполните ФИО').min(6, 'Минимум 6 символов'),
	phoneNumber: yup
		.string()
		.matches(
			/((((\+7)|7|8))?[ -]?|)\(?9\d{2}\)?[\s-]?(\d{3})([\s-]?\d{2}){2}\b/,
			'Неверно заполнен номер телефона',
		)
		.required('Заполните номер телефона'),
});

export const ApplicationForm = () => {
	const [fullName, setFullName] = useState('');
	const [phoneNumber, setPhoneNumber] = useState('');
	const [problemDescription, setProblemDescription] = useState('');
	const [phoneError, setPhoneError] = useState('');
	const [fullNameError, setFullNameError] = useState('');

	const validateFullName = async () => {
		try {
			await applicationFormSchema.validateAt('fullName', { fullName });

			setFullNameError('');

			return true;
		} catch (error) {
			setFullNameError(error.message);

			return false;
		}
	};

	const validatePhone = async () => {
		try {
			await applicationFormSchema.validateAt('phoneNumber', { phoneNumber });

			setPhoneError('');

			return true;
		} catch (error) {
			setPhoneError(error.message);

			return false;
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		const isFullNameValid = await validateFullName();
		const isPhoneValid = await validatePhone();

		if (!isFullNameValid || !isPhoneValid) {
			return;
		}

		request('/applications', 'POST', {
			fullName,
			phoneNumber,
			problemDescription,
		});
		setFullName('');
		setPhoneNumber('');
		setProblemDescription('');
		setPhoneError('');
		setFullNameError('');
		alert('Заявка отправлена!');
	};

	return (
		<div className={styles.application_container}>
			<h1 className={styles.application_title}>Запись к врачу</h1>
			<form className={styles.form}>
				<div className={styles.input_container}>
					ФИО
					<input
						type="text"
						className={`${styles.input} ${
							fullNameError ? styles.input_error : ''
						}`}
						value={fullName}
						onChange={(e) => setFullName(e.target.value)}
						onBlur={validateFullName}
					/>
					{fullNameError && (
						<div className={styles.error_text}>{fullNameError}</div>
					)}
				</div>
				<div className={styles.input_container}>
					Номер телефона
					<input
						type="tel"
						className={`${styles.input} ${
							phoneError ? styles.input_error : ''
						}`}
						value={phoneNumber}
						onChange={(e) => setPhoneNumber(e.target.value)}
						onBlur={validatePhone}
					/>
					{phoneError && <div className={styles.error_text}>{phoneError}</div>}
				</div>
				<div className={styles.input_container}>
					Опишите вашу проблему
					<textarea
						className={styles.textarea}
						value={problemDescription}
						onChange={(e) => setProblemDescription(e.target.value)}
					/>
				</div>
				<button
					className={styles.button}
					type="submit"
					onClick={handleSubmit}
					disabled={!fullName || !phoneNumber}
				>
					Отправить
				</button>
			</form>
		</div>
	);
};
