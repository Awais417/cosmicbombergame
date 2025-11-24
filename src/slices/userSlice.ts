import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface UserDataState {
    id?: string;
    handle?: string;
    hp_max?: number;
    level?: number;
    xp?: number;
    coins?: number;
    wonder?: number;
    created_date?: Date;
    updated_date?: Date;
}

interface UserState {
    userdata?: UserDataState;
    token?: string | null;
}

const initialState: UserState = {
    userdata: {},
    token: null,
};

export const getUser = createAsyncThunk("tgg/getUser", async () => {
    const token = localStorage.getItem("token");
    console.log("token----", token);
    const response = await axios.get(
        `${import.meta.env.VITE_TGG_PUBLIC_API_URL}/v1/user`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    console.log("response", response);
    return {
        response: response.data,
    };
});

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setToken: (state, action) => {
            state.token = action.payload;
        },
        setUser: (state, action) => {
            console.log("setUser action payload", action.payload);
            state.userdata = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getUser.fulfilled, (state, action) => {
            const response = action.payload.response;
            state.userdata = response;
        });
    },
});

export const { setToken, setUser } = userSlice.actions;

// Action creators are generated for each case reducer function

export default userSlice.reducer;
