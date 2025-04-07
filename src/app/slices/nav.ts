import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { type RootState } from '../store';

interface Nav {
	collapsed: boolean;
	activeLink: string;
	filtersOpened: boolean;
}

const initialState: Nav = {
	collapsed: false,
	activeLink: '',
	filtersOpened: false,
};

const slice = createSlice({
	name: 'nav',
	initialState,
	reducers: {
		toggleNav: (state) => {
			state.collapsed = !state.collapsed;
		},
		setCollapsedValue: (state, action: PayloadAction<boolean>) => {
			state.collapsed = action.payload.valueOf();
		},
		setActiveLink: (state, action: PayloadAction<string>) => {
			state.activeLink = action.payload;
		},
		toggleFilters: (state, action: PayloadAction<boolean>) => {
			state.filtersOpened = action.payload;
		},
	},
});

export const { toggleNav, setActiveLink, setCollapsedValue, toggleFilters } = slice.actions;
export const selectCollapsedValue = (state: RootState) => state.nav.collapsed;
export const selectActiveLink = (state: RootState) => state.nav.activeLink;
export default slice.reducer;
