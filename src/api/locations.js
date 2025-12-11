import http from "./http";

export const getLocations = (page = 1) => {
    return http.get(`locations?page=${page}`);
}

export const getLocationById = (id)=>{
    return http.get(`/locations/${id}`);
}
