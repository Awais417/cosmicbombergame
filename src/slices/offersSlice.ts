import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { setUser } from "./userSlice";
interface OfferState {
    key: string;
    progress: number;
    claimed: boolean;
    end_date: null;
    reward_type: string;
    reward_amount: number;
    cta: string;
    title: string;
    desc: string;
}
interface OffersState {
    offers?: Array<OfferState>;
}

interface offerClaimPassType {
    keyname: string;
    index: number;
}
const initialState: OffersState = {
    offers: [],
};

const token = "HoJffK5js6bpS1pdYPsg2nF_pemdxBSGqSE6W0S_Wl4";
export const getOffers = createAsyncThunk("tgg/getOffers", async () => {
    const response = await axios.get(
        `${import.meta.env.VITE_TGG_PUBLIC_API_URL}/v1/offers`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    console.log("getOffers response", response);
    return {
        response: response.data,
    };
});

export const offerClaim = createAsyncThunk(
    "tgg.offerClaim",
    async ({ keyname, index }: offerClaimPassType, { dispatch }) => {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_TGG_PUBLIC_API_URL}/v1/offers/claim`,
                { key: keyname, txn: "123" },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            console.log("index data", keyname);
            dispatch(setUser(response.data));
            return { index: index };
        } catch (e) {
            console.log("Error occured", e, 1, index);
            return { index: index };
        }
    }
);

export const offersSlice = createSlice({
    name: "offers",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getOffers.fulfilled, (state, action) => {
                const response = action.payload.response;
                state.offers = response;
            })
            .addCase(offerClaim.fulfilled, (state, action) => {
                console.log("offerSlice action payload", action.payload);
                state.offers?.[action.payload.index].claimed == true;
            });
    },
});

// Action creators are generated for each case reducer function

export default offersSlice.reducer;
