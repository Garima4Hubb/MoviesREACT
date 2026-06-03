import axios from "axios"
const API_KEY = "f5408f49d41a986ea3222fc0ea9ac5f2";
const BASE_URL = "https://api.themoviedb.org/3"

export const getPopularMovies = async ()=>{
    const response = await axios.get(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
    return response.data.results
}

export const searchMovies = async (query)=>{
    const response = await axios.get(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
    return response.data.results
}

/*export const getPopularMovies = async ()=>{
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
    const data = await response.json()
    return data.results
}

export const searchMovies = async (query)=>{
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
    const data = await response.json()
    return data.results
} */



