const DATA_KEYS = {
PRODUCTS: 'pos_products',
CATEGORIES: 'pos_categories',
ORDERS: 'pos_orders',
};

export const getData = (key) => {
const data = localStorage.getItem(key);
return data ? JSON.parse(data) : [];
};

export const saveData = (key, data) => {
localStorage.setItem(key, JSON.stringify(data));
};

export const getProducts = () => getData(DATA_KEYS.PRODUCTS);
export const saveProducts = (products) => saveData(DATA_KEYS.PRODUCTS, products);

export const getCategories = () => getData(DATA_KEYS.CATEGORIES);
export const saveCategories = (categories) => saveData(DATA_KEYS.CATEGORIES, categories);

export const getOrders = () => getData(DATA_KEYS.ORDERS);
export const saveOrders = (orders) => saveData(DATA_KEYS.ORDERS, orders);

// Initialize default data if empty
export const initializeData = () => {
if (getProducts().length === 0) {
    const defaultProducts = [
    { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics', stock: 10 },
    { id: 2, name: 'Smartphone', price: 699.99, category: 'Electronics', stock: 15 },
    { id: 3, name: 'Headphones', price: 99.99, category: 'Electronics', stock: 20 },
    { id: 4, name: 'T-Shirt', price: 19.99, category: 'Clothing', stock: 30 },
    { id: 5, name: 'Jeans', price: 49.99, category: 'Clothing', stock: 25 },
    ];
    saveProducts(defaultProducts);
}

if (getCategories().length === 0) {
    const defaultCategories = ['Electronics', 'Clothing', 'Food', 'Books', 'Other'];
    saveCategories(defaultCategories);
}
};

initializeData();