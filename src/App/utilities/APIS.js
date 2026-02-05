
// src/services/api.js
import axios from 'axios';

import {APP_URL} from "./Env";

export const BASE_URL = APP_URL;




// Dashboard

// Users
export const APIUserStore = BASE_URL+"/api/user/store";
export const APIUserList = BASE_URL+"/api/user/list";
export const APIUserLogin = BASE_URL+"/api/user/login";
export const APIUserUpdate = BASE_URL+"/api/user/update";
export const APIUserDelete = BASE_URL+"/api/user/delete";
export const APIUserUpdatePassword = BASE_URL+"/api/user/update/password";


// Cameras Services
export const APICamerasServicesList = BASE_URL+"/api/cameras/services/list";
export const APICamerasServicesAdminList = BASE_URL+"/api/cameras/services/admin/list";
export const APICamerasServicesStore = BASE_URL+"/api/cameras/services/store";
export const APICamerasServicesShowById = BASE_URL+"/api/cameras/services/show/{id}";
export const APICamerasServicesUpdate = BASE_URL+"/api/cameras/services/update";
export const APICamerasServicesDelete = BASE_URL+"/api/cameras/services/delete";
// Cameras Categories
export const APICamerasCategoriesList = BASE_URL+"/api/cameras/categories/list";
export const APICamerasCategoriesAdminList = BASE_URL+"/api/cameras/categories/admin/list";
export const APICamerasCategoriesStore = BASE_URL+"/api/cameras/categories/store";
export const APICamerasCategoriesShowById = BASE_URL+"/api/cameras/categories/show/{id}";
export const APICamerasCategoriesUpdate = BASE_URL+"/api/cameras/categories/update";
export const APICamerasCategoriesDelete = BASE_URL+"/api/cameras/categories/delete";


// Ict Services
export const APIICTServicesList = BASE_URL+"/api/ict/services/list";
export const APIICTServicesAdminList = BASE_URL+"/api/ict/services/admin/list";
export const APIICTServicesStore = BASE_URL+"/api/ict/services/store";
export const APIICTServicesShowById = BASE_URL+"/api/ict/services/show/{id}";
export const APIICTServicesUpdate = BASE_URL+"/api/ict/services/update";
export const APIICTServicesDelete = BASE_URL+"/api/ict/services/delete";
// ICT Categories
export const APIICTCategoriesList = BASE_URL+"/api/ict/categories/list";
export const APIICTCategoriesAdminList = BASE_URL+"/api/ict/categories/admin/list";
export const APIICTCategoriesStore = BASE_URL+"/api/ict/categories/store";
export const APIICTCategoriesShowById = BASE_URL+"/api/ict/categories/show/{id}";
export const APIICTCategoriesUpdate = BASE_URL+"/api/ict/categories/update";
export const APIICTCategoriesDelete = BASE_URL+"/api/ict/categories/delete";

// Contact
export const APIContactList = BASE_URL+"/api/messages/list";
export const APIContactStore = BASE_URL+"/api/messages/store";
export const APIContactShowById = BASE_URL+"/api/messages/show/{id}";
export const APIContactUpdate = BASE_URL+"/api/messages/update";
export const APIContactDelete = BASE_URL+"/api/messages/delete";

// Quotes
export const APIQuotesList = BASE_URL+"/api/quotention/list";
export const APIQuotesStore = BASE_URL+"/api/quotention/store";
export const APIQuotesShowById = BASE_URL+"/api/quotention/show/{id}";
export const APIQuotesUpdate = BASE_URL+"/api/quotention/update";
export const APIQuotesDelete = BASE_URL+"/api/quotention/delete";


// Slider
export const APISliderList = BASE_URL+"/api/slider/list";
export const APISliderAdminList = BASE_URL+"/api/slider/admin/list";
export const APISliderStore = BASE_URL+"/api/slider/store";
export const APISliderShowById = BASE_URL+"/api/slider/show/{id}";
export const APISliderUpdate = BASE_URL+"/api/slider/update";
export const APISliderDelete = BASE_URL+"/api/slider/delete";




const api = axios.create({
  baseURL: 'http://localhost:8000/api', // Laravel backend URL
});

export const getCategories = () => api.get('/categories');
export const getCategory = (id) => api.get(`/categories/${id}`);
export const createCategory = (category) => api.post('/categories', category);
export const updateCategory = (id, category) => api.put(`/categories/${id}`, category);
export const deleteCategory = (id) => api.delete(`/categories/${id}`);

export const getProducts = () => api.get('/products');
export const getProduct = (id) => api.get(`/products/${id}`);
export const createProduct = (product) => api.post('/products', product);
export const updateProduct = (id, product) => api.put(`/products/${id}`, product);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

export default api;





