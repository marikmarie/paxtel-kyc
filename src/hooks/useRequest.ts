import axios, { AxiosInstance, AxiosError } from 'axios';
import { __prod__ } from '@/utils/__prod__';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/app/store';
import { toast } from 'sonner';

const BASE_URL = __prod__
	? import.meta.env.VITE_APP_BASE_URL_PROD
	: import.meta.env.VITE_APP_BASE_URL_DEV;

export default function useRequest( _requireAuth: boolean = false ): AxiosInstance {
	const token = useSelector( ( state: RootState ) => state.auth.accessToken );

	const dispatch = useDispatch();

	const instance = axios.create( {
		baseURL: BASE_URL,
		headers: { Authorization: `Bearer ${token}` },
	} );

	instance.interceptors.response.use(
		( response ) => {
			if ( Array.isArray( response.data ) ) {
				return response;
			}

			if ( !response.data.message ) {
				return response;
			}
			return response;
		},
		( error: AxiosError ) => {
			if ( !error.response?.data ) {
				return
			}
			// @ts-ignore
			if ( error.response?.status === 401 ) {
				dispatch( signout() );
			}
			// @ts-ignore
			if ( error.response?.data?.message === "File Does Not exist" ) {
				return;
			}
			// @ts-ignore
			if ( error.response?.data?.message === "Token not found" ) {
				return;
			}
			// @ts-ignore
			toast.error( error.response.data?.message );

			return Promise.reject( error );
		}
	);

	return instance;
}

function signout(): any {
	throw new Error( 'Function not implemented.' );
}

