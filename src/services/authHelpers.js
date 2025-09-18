import axios from "axios";
import { APP_URL } from "./Env";

export const getToken = () => {
    return sessionStorage.getItem('jwtToken');
};


export const headers = {
    'Authorization': `Bearer ${getToken()}`,
    'Content-Type': 'multipart/form-data'
};

export const getRefreshToken = () => {
    return sessionStorage.getItem('refreshToken');
};

export const setTokens = (token, refreshToken = null) => {
    sessionStorage.setItem('jwtToken', token);
    if (refreshToken) {
        sessionStorage.setItem('refreshToken', refreshToken);
    }
};

export const isTokenValid = () => {
    const token = getToken();
    const expiry = sessionStorage.getItem('tokenExpiry');
    if (!token || !expiry) return false;
    return Date.now() < parseInt(expiry);
};

export const isTokenExpiringSoon = () => {
    const expiry = sessionStorage.getItem('tokenExpiry');
    if (!expiry) return true;
    // Consider token expiring if it has less than 5 minutes left
    return Date.now() > (parseInt(expiry) - (5 * 60 * 1000));
};

export const setTokenExpiry = (expiresIn) => {
    const expiryTime = Date.now() + (expiresIn * 1000);
    sessionStorage.setItem('tokenExpiry', expiryTime.toString());
};

export const logout = () => {
    sessionStorage.removeItem('jwtToken');
    sessionStorage.removeItem('refreshToken');
    sessionStorage.removeItem('tokenExpiry');
    sessionStorage.removeItem('userInfo');
    delete axios.defaults.headers.common['Authorization'];
};

export const refreshAuthToken = async () => {
    try {
        const response = await axios.post(`${APP_URL}/user/refresh`, {}, {headers
            // headers: {
            //     'Authorization': `Bearer ${getToken()}`,
            //     'Content-Type': 'application/json'
            // }
        });

        if (response.data.status === 'success') {
            const { token, expires_in } = response.data.data;
            setTokens(token);
            setTokenExpiry(expires_in);
            // Update axios default headers
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            return token;
        }
    } catch (error) {
        console.error('Token refresh failed:', error);
        logout();
        throw error;
    }
};
// / Method 1: Using the configured axios instance
// const fetchUserData = async () => {
//     try {
//         const response = await api.get('/user/profile');
//         return response.data;
//     } catch (error) {
//         console.error('Error fetching user data:', error);
//         throw error;
//     }
// };

// // Method 2: Using custom headers
// const updateUserData = async (data) => {
//     try {
//         const response = await axios.post('/user/update', data, {
//             headers: getAuthHeaders()
//         });
//         return response.data;
//     } catch (error) {
//         console.error('Error updating user data:', error);
//         throw error;
//     }
// };