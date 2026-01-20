
import useSWR from "swr";
import axios from "axios";
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URI,
});

export default api;


export const authApi = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URI,
});

export const authMultiFormApi = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URI,
});


authApi.interceptors.request.use((config: any) => {
    config.headers['authorization'] = `Bearer ${localStorage.getItem("web-token")}`
    return config
}, (error : any) => {
    return Promise.reject(error)
})

authMultiFormApi.interceptors.request.use((config: any) => {
    config.headers['Authorization'] = `Bearer ${localStorage.getItem("web-token")}`
    config.headers["content-type"] = "multipart/form-data"
    return config
}, (error : any) => {
    return Promise.reject(error)
})


// ----------------------------------------------------------------


export const fetcher = async (url: string) => {
    const { data } = await api.get(url);
    return data;
}

export const authFetcher = async (url: string) => {
    const { data } = await authApi.get(url);
    return data;
}


export function useApi(url: string) {
    const { data, error, isLoading } = useSWR(url, fetcher)
    return {
        data,
        isLoading,
        isError: error
    }
}

// -----------------------------------------------------------

export async function getSignedUrl({ key, content_type }: any) {
    const response = await authApi.post("/bucket/signed_url", {
        key,                //key = "public/" + key;
        content_type,
    });

    return response.data;
}
