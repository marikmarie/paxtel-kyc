import storage from 'redux-persist/lib/storage';
import { configureStore } from '@reduxjs/toolkit';
import {
	persistStore,
	FLUSH,
	REHYDRATE,
	PAUSE,
	PERSIST,
	PURGE,
	REGISTER,
	persistReducer,
} from 'redux-persist';

import authReducer from './slices/auth';
import navReducer from './slices/nav';

const persistedAuthReducer = persistReducer({ key: 'auth', storage }, authReducer);
const persistedNavReducer = persistReducer({ key: 'nav', storage }, navReducer);

const store = configureStore({
	reducer: {
		auth: persistedAuthReducer,
		nav: persistedNavReducer,
	},
	// @ts-ignore
	devTools: process.env.NODE_ENV !== 'production',
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			serializableCheck: {
				ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
			},
		}),
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
