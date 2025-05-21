import { setCreate_password_token, signin, User } from '@/app/slices/auth';
import useRequest from '@/hooks/useRequest';
import { useMutation } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '@/app/store';
import { toast } from 'sonner';

interface LoginResponse {
	status: number;
	message: string;
	token: string;
	data: User
}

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

interface VerifyOtpResponse {
	status: number;
	token: string;
}

export function useAuth() {
	const request = useRequest()
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const createPasswordToken = useSelector( ( state: RootState ) => state.auth.create_password_token )

	const getOtp = useMutation( {
		mutationFn: ( { msisdn }: GetOtpPayload ) => request.get( `/users/getOtp?MSISDN=${msisdn}` ),
	} );

	const verifyOtp = useMutation( {
		mutationFn: ( { msisdn, otp }: VerifyOtpPayload ) =>
			request.post( `/users/${msisdn}/verifyOtp?otp=${otp}` ),
		onSuccess: ( res: AxiosResponse<VerifyOtpResponse> ) => {
			dispatch( setCreate_password_token( res.data.token ) )
			navigate( "/password" );
		},
		onError: () => toast.error( "OTP verification failed" ),
	} );

	const register = useMutation( {
		mutationFn: ( data: RegisterPayload ) => request.post( '/users', data ),
	} );

	const createPassword = useMutation( {
		mutationFn: ( data: CreatePasswordPayload ) => request.post( '/users/createPassword', data, {
			headers: {
				Authorization: `Bearer ${createPasswordToken}`
			}
		} ),
		onSuccess: () => {
			navigate( "/signin" )
		}
	} );

	const login = useMutation( {
		mutationFn: ( data: LoginPayload ) => request.post( '/users/login', data ),
		onSuccess: ( res: AxiosResponse<LoginResponse> ) => {

			console.log( res.data )

			dispatch( signin( {
				token: res.data.token,
				user: res.data.data,
				refreshToken: "",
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
