import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { end_points } from "../../../api/api_url/api_url"
import axiosInstance from '../../../api/axiosInstance/axiosInstance'

const user_url = end_points.users
const verify_url = end_points.verifyemail
const login_url = end_points.login
const book_url = end_points.books
const download_url = end_points.download
const feedback_url = end_points.feedback
const subscribe_url = end_points.subscribe

const initial_value = {
    isLoading: false,
    postValue: [],
    downloadValue: [],
    error: null
}

export const getUsers = createAsyncThunk("alldata/getUsers",
    async () => {
        const res = await axiosInstance.get(user_url)
        // console.log("Axios response for posts api",res)
        return res?.data
    }
)

export const postUsers = createAsyncThunk("alldata/postUsers",
    async (postdata) => {
        const res = await axiosInstance.post(user_url, postdata)
        return res?.data
    }
)

export const verifyUsers = createAsyncThunk("alldata/verifyUsers",
    async (postdata) => {
        const res = await axiosInstance.post(verify_url, postdata)
        return res?.data
    }
)

export const loginUsers = createAsyncThunk("alldata/loginUsers",
    async (postdata) => {
        const res = await axiosInstance.post(login_url, postdata)
        return res?.data
    }
)

export const editUsers = createAsyncThunk("alldata/editUsers",
    async (postdata) => {
        const res = await axiosInstance.put(user_url, postdata)
        // alert("Book updated Successfully")
        getUsers()
        return res?.data
    }
)

export const getBooks = createAsyncThunk("alldata/getBooks",
    async () => {
        const res = await axiosInstance.get(book_url)
        return res?.data
    }
)

export const getDownload = createAsyncThunk("alldata/getDownload",
    async () => {
        const res = await axiosInstance.get(download_url)
        return res?.data
    }
)

export const postDownload = createAsyncThunk("alldata/postDownload",
    async (post) => {
        const res = await axiosInstance.post(download_url, post)
        return res?.data
    }
)

export const deleteDownload = createAsyncThunk("alldata/deleteDownload",
    async (item_id) => {
        const res = await axiosInstance.delete(`${download_url}/${item_id}`)
        alert(res?.data?.message)
        window.location.reload()
        return res?.data
    }
)

export const postFeedBack = createAsyncThunk("alldata/postFeedBack",
    async (post) => {
        const res = await axiosInstance.post(feedback_url, post)
        return res?.data
    }
)

export const subscribeUsers = createAsyncThunk("alldata/subscribeUsers",
    async (postdata) => {
        const res = await axiosInstance.put(subscribe_url, postdata)
        getUsers()
        return res?.data
    }
)


export const authSlice = createSlice({
    name: "alldata",
    initialState: initial_value,

    extraReducers: (builder) => {

        // get users

        builder.addCase(getUsers.pending, (state, action) => {
            state.isLoading = true
        })

        builder.addCase(getUsers.fulfilled, (state, action) => {
            // console.log("Action for fulfilled", action)
            state.isLoading = false
            state.postValue = action.payload
            state.error = null
        })

        builder.addCase(getUsers.rejected, (state, action) => {
            console.log("Action for rejected", action)
            state.isLoading = false
            state.postValue = []
            state.error = action.error.message
        })

        // post users

        builder.addCase(postUsers.pending, (state, action) => {
            state.isLoading = true
        })

        builder.addCase(postUsers.fulfilled, (state, action) => {
            console.log("Action for fulfilled", action)
            state.isLoading = false
            state.postValue = action.payload
            state.error = null
        })

        builder.addCase(postUsers.rejected, (state, action) => {
            console.log("Action for rejected", action)
            state.isLoading = false
            state.postValue = []
            state.error = action.error.message
        })

        // verify users

        builder.addCase(verifyUsers.pending, (state, action) => {
            state.isLoading = true
        })

        builder.addCase(verifyUsers.fulfilled, (state, action) => {
            console.log("Action for fulfilled", action)
            state.isLoading = false
            state.postValue = action.payload
            state.error = null
        })

        builder.addCase(verifyUsers.rejected, (state, action) => {
            console.log("Action for rejected", action)
            state.isLoading = false
            state.postValue = []
            state.error = action.error.message
        })

        // login users

        builder.addCase(loginUsers.pending, (state, action) => {
            state.isLoading = true
        })

        builder.addCase(loginUsers.fulfilled, (state, action) => {
            console.log("Action for fulfilled", action)
            state.isLoading = false
            state.postValue = action.payload
            state.error = null
        })

        builder.addCase(loginUsers.rejected, (state, action) => {
            console.log("Action for rejected", action)
            state.isLoading = false
            state.postValue = []
            state.error = action.error.message
        })

        // edit users

        builder.addCase(editUsers.pending, (state, action) => {
            state.isLoading = true
        })

        builder.addCase(editUsers.fulfilled, (state, action) => {
            console.log("Action for fulfilled", action)
            state.isLoading = false
            state.postValue = action.payload
            state.error = null
        })

        builder.addCase(editUsers.rejected, (state, action) => {
            console.log("Action for rejected", action)
            state.isLoading = false
            state.postValue = []
            state.error = action.error.message
        })

        // get books

        builder.addCase(getBooks.pending, (state, action) => {
            state.isLoading = true
        })

        builder.addCase(getBooks.fulfilled, (state, action) => {
            console.log("Action for fulfilled", action)
            state.isLoading = false
            state.postValue = action.payload
            state.error = null
        })

        builder.addCase(getBooks.rejected, (state, action) => {
            console.log("Action for rejected", action)
            state.isLoading = false
            state.postValue = []
            state.error = action.error.message
        })

        // get download

        builder.addCase(getDownload.pending, (state, action) => {
            state.isLoading = true
        })

        builder.addCase(getDownload.fulfilled, (state, action) => {
            console.log("Action for fulfilled", action)
            state.isLoading = false
            state.downloadValue = action.payload
            state.error = null
        })

        builder.addCase(getDownload.rejected, (state, action) => {
            console.log("Action for rejected", action)
            state.isLoading = false
            state.downloadValue = []
            state.error = action.error.message
        })

        // post download

        builder.addCase(postDownload.pending, (state, action) => {
            state.isLoading = true
        })

        builder.addCase(postDownload.fulfilled, (state, action) => {
            console.log("Action for fulfilled", action)
            state.isLoading = false
            state.downloadValue = action.payload
            state.error = null
        })

        builder.addCase(postDownload.rejected, (state, action) => {
            console.log("Action for rejected", action)
            state.isLoading = false
            state.downloadValue = []
            state.error = action.error.message
        })

        // delete download

        builder.addCase(deleteDownload.pending, (state, action) => {
            state.isLoading = true
        })

        builder.addCase(deleteDownload.fulfilled, (state, action) => {
            console.log("Action for fulfilled", action)
            state.isLoading = false
            state.downloadValue = action.payload
            state.error = null
        })

        builder.addCase(deleteDownload.rejected, (state, action) => {
            console.log("Action for rejected", action)
            state.isLoading = false
            state.downloadValue = []
            state.error = action.error.message
        })

        // post feedback

        builder.addCase(postFeedBack.pending, (state, action) => {
            state.isLoading = true
        })

        builder.addCase(postFeedBack.fulfilled, (state, action) => {
            console.log("Action for fulfilled", action)
            state.isLoading = false
            state.postValue = action.payload
            state.error = null
        })

        builder.addCase(postFeedBack.rejected, (state, action) => {
            console.log("Action for rejected", action)
            state.isLoading = false
            state.postValue = []
            state.error = action.error.message
        })

        // subscribe users

        builder.addCase(subscribeUsers.pending, (state, action) => {
            state.isLoading = true
        })

        builder.addCase(subscribeUsers.fulfilled, (state, action) => {
            console.log("Action for fulfilled", action)
            state.isLoading = false
            state.postValue = action.payload
            state.error = null
        })

        builder.addCase(subscribeUsers.rejected, (state, action) => {
            console.log("Action for rejected", action)
            state.isLoading = false
            state.postValue = []
            state.error = action.error.message
        })

    }
})

export default authSlice.reducer