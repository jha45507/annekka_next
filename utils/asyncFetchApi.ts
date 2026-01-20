import BackendURI from "./BackendURI";

export async function asyncFetchApi(url:string) {
    const response = await fetch( `${BackendURI}/` + url, { next: { revalidate: 3600 } });
    const data = await response.json();
    return data;
    
}