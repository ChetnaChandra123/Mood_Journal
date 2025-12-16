// // client/src/services/auth.js
// import api from "./api";

// export const signup = (payload) => api.post("/auth/register", payload);
// export const login = (payload) => api.post("/auth/login", payload);
// export const me = () => api.get("/auth/me"); // optional

// import API, { setAuthToken } from "./api";

// export const register = async (payload) => {
//   const res = await API.post("/auth/register", payload);
//   if (res.data.token) {
//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("user", JSON.stringify(res.data.user));
//     setAuthToken(res.data.token);
//   }
//   return res;
// };

// export const login = async (payload) => {
//   const res = await API.post("/auth/login", payload);
//   if (res.data.token) {
//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("user", JSON.stringify(res.data.user));
//     setAuthToken(res.data.token);
//   }
//   return res;
// };

// export const me = () => API.get("/auth/me");
// export const logout = () => { localStorage.removeItem("token"); setAuthToken(null); };

import API, { setAuthToken } from "./api";

export const register = async (payload) => {
  const res = await API.post("/auth/register", payload);

  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
    setAuthToken(res.data.token);
  }

  return res.data;
};

export const login = async (payload) => {
  const res = await API.post("/auth/login", payload);

  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
    setAuthToken(res.data.token);
  }

  return res.data;
};
