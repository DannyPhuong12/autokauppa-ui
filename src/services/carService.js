import axios from 'axios';

const API_URL = 'http://localhost:3000/cars';

export const getCars = () => axios.get(API_URL);
export const addCar = (newCar) => axios.post(API_URL, newCar);
export const updateCar = (id, updatedCar) => axios.put(`${API_URL}/${id}`, updatedCar);
export const deleteCar = (id) => axios.delete(`${API_URL}/${id}`);