import axios from "axios"
import baseurl from "../api_url/api_url"

const axiosInstance = axios.create({
    baseURL: baseurl
})

axiosInstance.interceptors.request.use(
    async function name(config) {
        const token = sessionStorage.getItem("maintoken");
        // console.log("tok",tokendata)
        if(token) {
            // config.headers["x-access-token"] = tokendata;
            config.headers.Authorization = token;
            // config.headers.Authorization = `Bearer ${token}`;
        }
        // console.log("Request headers:", config.headers); // Debug log
        return config;
    },
    function (err) {
        return Promise.reject(err)
    }
)

export default axiosInstance