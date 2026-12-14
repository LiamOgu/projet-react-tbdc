import axios from 'axios';

const api = axios.create({ baseURL: 'https://ghibliapi.vercel.app' });

export async function fetchFilms() {
  const response = await api.get('/films');
  return response.data;
}

export async function fetchFilm(id) {
  const response = await api.get(`/films/${id}`);
  return response.data;
}

export async function fetchPeople() {
  const response = await api.get('/people');
  return response.data;
}

export async function fetchLocations() {
  const response = await api.get('/locations');
  return response.data;
}

export async function fetchPerson(id) {
  const response = await api.get(`/people/${id}`);
  return response.data;
}
