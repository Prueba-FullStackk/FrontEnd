import axios from "axios";

const API = "http://localhost:8080/api/personajes";

export const getPersonajes = (orden = "fecha") =>
    axios.get(`${API}?orden=${orden}`);

export const crearPersonaje = (data) =>
    axios.post(API, data);

export const eliminarPersonaje = (id) =>
    axios.delete(`${API}/${id}`);

export const actualizarPersonaje = (id, data) =>
    axios.put(`${API}/${id}`, data);