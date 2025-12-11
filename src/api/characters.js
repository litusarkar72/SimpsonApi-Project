import http from './http';
export const getCharacter = (page = 1) => {
    return http.get(`characters?page =${page}`);

}
 export const getCharacterById = (id)=>{
    return http.get(`/characters/${id}`);
 }

