// src/api.js
import axios from "axios";

const BASE_URL = "https://8080-adfecefdeeedaceebbbdbcfdbdb.premiumproject.examly.io/api/players";

export const addPlayer = (player) => axios.post(`${BASE_URL}/addPlayer`, player);
export const getAllPlayers = () => axios.get(`${BASE_URL}/allPlayers`);
export const getPlayerById = (id) => axios.get(`${BASE_URL}/${id}`);
export const updatePlayer = (id, player) => axios.put(`${BASE_URL}/${id}`, player);
export const deletePlayer = (id) => axios.delete(`${BASE_URL}/${id}`);
export const getPlayersByPosition = (position) =>
  axios.get(`${BASE_URL}/byPosition?position=${position}`);
export const getPlayersSortedByCountry = () => axios.get(`${BASE_URL}/sortedByCountry`);
