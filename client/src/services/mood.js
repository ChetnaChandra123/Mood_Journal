import API from "./api";

export const fetchMoods = () => API.get("/moods");
export const addMood = (payload) => API.post("/moods", payload);
export const deleteMood = (id) => API.delete(`/moods/${id}`);
