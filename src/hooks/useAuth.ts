import { signin } from '@/app/slices/auth';
import useRequest from '@/hooks/useRequest';
import { useMutation } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

interface GetOtpPayload {
	msisdn: string;
}

interface VerifyOtpPayload {
	msisdn: string;
	otp: string;
}

interface RegisterPayload {
	msisdn: string;
	firstName: string;
	lastName: string;
	emailAddress: string;
}

interface CreatePasswordPayload {
	password: string;
	confirmPassword: string;
}

interface LoginPayload {
	msisdn: string;
	password: string;
}

export function useAuth() {
	const request = useRequest()
	const dispatch = useDispatch()
	const navigate = useNavigate()

	const getOtp = useMutation( {
		mutationFn: ( { msisdn }: GetOtpPayload ) => request.get( `/users/getOtp?MSISDN=${msisdn}` ),
	} );

	const verifyOtp = useMutation( {
		mutationFn: ( { msisdn, otp }: VerifyOtpPayload ) =>
			request.post( `/users/${msisdn}/verifyOtp?otp=${otp}` ),
		onSuccess: () => {
			navigate( "/password" )
		}
	} );

	const register = useMutation( {
		mutationFn: ( data: RegisterPayload ) => request.post( '/users', data ),
	} );

	const createPassword = useMutation( {
		mutationFn: ( data: CreatePasswordPayload ) => request.post( '/users/createPassword', data ),
		onSuccess: () => {
			navigate( "/password" )
		}
	} );

	const login = useMutation( {
		mutationFn: ( data: LoginPayload ) => request.post( '/users/login', data ),
		onSuccess: ( res: AxiosResponse ) => {
			console.log( res.data )
			dispatch( signin( {
				accessToken: res.data.authenticatedTokens.accessToken,
				refreshToken: res.data.authenticatedTokens.refreshToken,
				user: res.data.data,
			} ) )
			navigate( "/dashboard" )
		}
	} );

	return {
		getOtp,
		verifyOtp,
		register,
		createPassword,
		login,
	};
}
