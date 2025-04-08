import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../store';

export type UserRole = "DISTRIBUTOR" | "SUPER_ADMIN"

export interface User {
	id: string;
	distributorId: number | null;
	msisdn: string;
	firstName: string;
	lastName: string;
	emailAddress: string | null;
	idNumber: string | null;
	role: UserRole;
	status: "ACTIVE" | "INACTIVE";
	createdAt: string | null;
	updatedAt: string | null;
	images: string;
}

interface Auth {
	user: User | null;
	accessToken: string;
	create_password_token: string;
}

const initialState: Auth = {
	user: null,
	accessToken: '',
	create_password_token: '',
};

const slice = createSlice( {
	name: 'auth',
	initialState,
	reducers: {
		signin: (
			state,
			action: PayloadAction<{ accessToken: string; user: User }>
		) => {
			state.accessToken = action.payload.accessToken;
			state.user = action.payload.user;
		},
		setCreate_password_token: ( state, action: PayloadAction<string> ) => {
			state.create_password_token = action.payload;
		},
		set_access_token: ( state, action: PayloadAction<string> ) => {
			state.accessToken = action.payload;
		},
		signout: ( state ) => {
			state.user = null;
			state.accessToken = '';
		},
	},
} );

export const { signin, signout, setCreate_password_token, set_access_token } =
	slice.actions;
export const user = ( state: RootState ) => state.auth.user;
export const selectAccessToken = ( state: RootState ) => state.auth.accessToken;

export default slice.reducer;
