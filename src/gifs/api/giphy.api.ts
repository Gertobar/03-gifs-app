import axios from "axios";

export const giphyApi = axios.create({
    baseURL: '/api/v1/gifs',
    params: {
        lang: 'es',
        api_key: import.meta.env.VITE_GIPHY_API_KEY,
    },
})
