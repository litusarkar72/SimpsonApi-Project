import http from "./http";
export const getEpisodes = (page = 1) => {

    return http.get(`episodes?page=${page}`);
}

export const getEpisodesById = (id)=>{
    return http.get(`/episodes/${id}`)
}