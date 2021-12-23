import { configureStore } from "@reduxjs/toolkit";
import logger from "redux-logger";
import chatReducer from "../store/chatReducer";

const store = configureStore({
  reducer: {
    chatReducer,
  },
  middleware:(getDefaultMiddleware) => getDefaultMiddleware().concat(logger)
});

export default store;
