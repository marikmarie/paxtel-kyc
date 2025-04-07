import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';

export type UserRole = "DISTRIBUTOR" | "SUPER_ADMIN"

export interface User {
	firstName: string
	id: string
	images: string
	lastName: string
	msisdn: string
	password: string
	role: UserRole
	status: "ACTIVE" | "INACTIVE"
}

interface Auth {
	user: User | null;
	accessToken: string;
	refreshToken: string;
	create_password_token: string;
}

const initialState: Auth = {
	user: null,
	accessToken: '',
	refreshToken: '',
	create_password_token: '',
};

const slice = createSlice( {
	name: 'auth',
	initialState,
	reducers: {
		signin: (
			state,
			action: PayloadAction<{ accessToken: string; refreshToken: string; user: User }>
		) => {
			state.accessToken = action.payload.accessToken;
			state.refreshToken = action.payload.refreshToken;
			state.user = action.payload.user;
		},
		setCreate_password_token: ( state, action: PayloadAction<string> ) => {
			state.create_password_token = action.payload;
		},
		set_access_token: ( state, action: PayloadAction<string> ) => {
			state.accessToken = action.payload;
		},
		set_refresh_token: ( state, action: PayloadAction<string> ) => {
			state.refreshToken = action.payload;
		},
		signout: ( state ) => {
			state.user = null;
			state.accessToken = '';
			state.refreshToken = '';
		},
	},
} );

export const { signin, signout, setCreate_password_token, set_access_token, set_refresh_token } =
	slice.actions;
export const user = ( state: RootState ) => state.auth.user;
export const selectAccessToken = ( state: RootState ) => state.auth.accessToken;
export const selectRefreshToken = ( state: RootState ) => state.auth.refreshToken;

export default slice.reducer;
