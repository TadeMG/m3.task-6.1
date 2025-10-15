import styles from './operator-auth.module.css';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { useResetForm } from '../../hooks/use-reset-form';
import { request } from '../../utils/request';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const authFormSchema = yup.object().shape({
	email: yup
		.string()
		.required('Заполните электронную почту')
		.email('Неверно заполнена электронная почта'),
	password: yup
		.string()
		.required('Заполните пароль')
		.matches(
			/^[\w.$#%]+$/,
			'Неверно заполнен пароль. Допускаются буквы, цифры и знаки ., $, #, %',
		)
		.min(8, 'Неверно заполнен пароль. Минимум 8 символов'),
});

export const OperatorAuth = () => {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: {
			email: '',
			password: '',
		},
		resolver: yupResolver(authFormSchema),
	});

	const [serverError, setServerError] = useState(null);

	const dispatch = useDispatch();

	const navigate = useNavigate();

	useResetForm(reset);

	const onSubmit = ({ email, password }) => {
		request('/login', 'POST', { email, password }).then(({ error, operator }) => {
			if (error) {
				setServerError(`Ошибка запроса: ${error}`);
				return;
			}

			dispatch({ type: 'SET_OPERATOR', payload: operator });
			sessionStorage.setItem('operatorData', JSON.stringify(operator));
			navigate('/application-list', { replace: true });
		});
	};

	const emailError = errors?.email?.message;
	const passwordError = errors?.password?.message;
	const errorMessage = serverError || emailError || passwordError;

	return (
		<div className={styles.container}>
			<form className={styles.auth_form} onSubmit={handleSubmit(onSubmit)}>
				<h1 className={styles.title}>Login</h1>
				Электронная почта
				<input
					className={styles.input}
					type="email"
					{...register('email', { onChange: () => setServerError(null) })}
				/>
				{emailError && <span className={styles.error}>{emailError}</span>}
				Пароль
				<input
					className={styles.input}
					type="password"
					{...register('password', { onChange: () => setServerError(null) })}
				/>
				{passwordError && <span className={styles.error}>{passwordError}</span>}
				<button className={styles.button} disabled={!!errorMessage} type="submit">
					Войти
				</button>
				{serverError && <span className={styles.error}>{serverError}</span>}
			</form>
		</div>
	);
};
