import { configureStore } from "@reduxjs/toolkit"
import authReducer from "../Slice/AuthSlice/AuthSlice"

const store = configureStore({
    reducer: {
        posts: authReducer
    }
})

export default store