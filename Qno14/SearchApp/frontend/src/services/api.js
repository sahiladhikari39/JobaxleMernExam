import axios from "axios";

const BASE_URL = "http://localhost:5000/api/products";

export const fetchProducts = (search) => {
  return axios.get(`${BASE_URL}?search=${search}`);
};