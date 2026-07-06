import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Location = {
  id: number;
  name: string;
};

interface LocationState {
  state: Location;
  district: Location;
  city: Location;
}

const initialState: LocationState = {
  state: { id: 0, name: "" },
  district: { id: 0, name: "" },
  city: { id: 0, name: "" },
};

const locationSlice = createSlice({
  name: "location",
  initialState,
  reducers: {
    setStateLocation: (state, action: PayloadAction<Location>) => {
      state.state = action.payload;
      state.district = { id: 0, name: "" };
      state.city = { id: 0, name: "" };
    },

    setDistrictLocation: (state, action: PayloadAction<Location>) => {
      state.district = action.payload;
      state.city = { id: 0, name: "" };
    },

    setCityLocation: (state, action: PayloadAction<Location>) => {
      state.city = action.payload;
    },
  },
});

export const { setStateLocation, setDistrictLocation, setCityLocation } =
  locationSlice.actions;
export default locationSlice.reducer;
