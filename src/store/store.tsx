import {combineReducers, configureStore} from '@reduxjs/toolkit';
import {userApi} from "@/api/userApi/userApi";
import {TypedUseSelectorHook, useDispatch, useSelector} from "react-redux";
import storage from 'redux-persist/lib/storage';
import {authStore} from "@/store/auth.slice";
import { persistReducer, persistStore} from 'redux-persist';
import { modalSlice } from '@/modals/store/modal.store';
import { userCoursesApi } from '@/api/userCoursesApi/userCoursesApi';
import { filesApi } from '@/api/filesApi/files.api';

const rootReducer = combineReducers({
    [userApi.reducerPath]: userApi.reducer,
    [authStore.reducerPath]: authStore.reducer,
    [modalSlice.reducerPath]: modalSlice.reducer,
    [userCoursesApi.reducerPath]: userCoursesApi.reducer,
    [filesApi.reducerPath]: filesApi.reducer,
});

const persistConfig = {
    key: "root",
    storage,
    whitelist: [authStore.reducerPath],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }).concat([
            userApi.middleware,
            userCoursesApi.middleware,
            filesApi.middleware,
        ]),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
