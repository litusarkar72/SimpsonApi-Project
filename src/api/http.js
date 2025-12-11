import axios from "axios";

const http = axios.create({
    baseURL:"https://thesimpsonsapi.com/api",
    
})

export default http;
