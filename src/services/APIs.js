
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


// Categories
export const APICategoriesList = BASE_URL+"/api/user/categories/list";
export const APICategoriesNames = BASE_URL+"/api/user/categories/names";
export const APICategoriesStore = BASE_URL+"/api/user/categories/store";
export const APICategoriesUpdate = BASE_URL+"/api/user/categories/update";
export const APICategoriesDelete = BASE_URL+"/api/user/categories/delete";


// Products
export const APIProductsList = BASE_URL+"/api/user/products/list";
export const APIProductsStore = BASE_URL+"/api/user/products/store";
export const APIProductsUpdate = BASE_URL+"/api/user/products/update";
export const APIProductsDelete = BASE_URL+"/api/user/products/delete";
export const APIProductsUpdateStock  ="/api/user/products/update-stock";

// Orders
export const APIOrdersStore  = BASE_URL+"/api/user/orders/store";
export const APIOrdersList  = BASE_URL+"/api/user/orders/list";
