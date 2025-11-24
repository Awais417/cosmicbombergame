import { useDispatch } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { userSlice } from "./slices/userSlice";
import { offersSlice } from "./slices/offersSlice";

export const store = configureStore({
    reducer: {
        user: userSlice.reducer,
        offers: offersSlice.reducer,
    },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
