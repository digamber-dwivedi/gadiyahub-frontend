import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { newVehicleApi } from "../services/new_vehicle/query";
import { accountApi } from "../services/account/query";
import { usedVehicleApi } from "../services/used_vehicle/query";
import { chatApi } from "../services/chat/qurey";
import { contentApi } from "../services/content";
import { blogApi } from "../services/blog";
import { newVehicleApiV2 } from "@/api-client/new-vehicle/rootApi";
import { accountApiV2 } from "@/api-client/accoount/rootApi";
import { dealerApi } from "@/api-client/dealer/rootApi";
import { usedVehicleApiV2 } from "@/api-client/used-vehicle/rootApi";

import authSlice from "../slices/authSlice";
import sellVehicleSlice from "../slices/sellVehicleSlice";
import accountUiSlice from "../slices/accountUiSlice";
import locationSlice from "../slices/locationSlice";

// redux-persist
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import { blogApiV2 } from "@/api-client/blog/rootApi";

const rootReducer = combineReducers({
  // api reducers
  [newVehicleApi.reducerPath]: newVehicleApi.reducer,
  [accountApi.reducerPath]: accountApi.reducer,
  [usedVehicleApi.reducerPath]: usedVehicleApi.reducer,
  [chatApi.reducerPath]: chatApi.reducer,
  [contentApi.reducerPath]: contentApi.reducer,
  [blogApi.reducerPath]: blogApi.reducer,
  [newVehicleApiV2.reducerPath]: newVehicleApiV2.reducer,
  [accountApiV2.reducerPath]: accountApiV2.reducer,
  [dealerApi.reducerPath]: dealerApi.reducer,
  [usedVehicleApiV2.reducerPath]: usedVehicleApiV2.reducer,
  [blogApiV2.reducerPath]: blogApiV2.reducer,

  // slices
  auth: authSlice,
  location:locationSlice,
  sellVehicle: sellVehicleSlice,
  accountUi: accountUiSlice,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(
      newVehicleApi.middleware,
      accountApi.middleware,
      usedVehicleApi.middleware,
      chatApi.middleware,
      contentApi.middleware,
      blogApi.middleware,
      newVehicleApiV2.middleware,
      accountApiV2.middleware,
      dealerApi.middleware,
      usedVehicleApiV2.middleware,
      blogApiV2.middleware,
    ),
});

export const persistor = persistStore(store);
