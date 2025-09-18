// tokenMaintenance.js
import { isTokenExpiringSoon, refreshAuthToken } from './authHelpers';

export const setupTokenMaintenance = () => {
    // Check token status every minute
    setInterval(async () => {
        if (isTokenExpiringSoon()) {
            try {
                await refreshAuthToken();
                console.log('Token refreshed automatically');
            } catch (error) {
                console.error('Automatic token refresh failed:', error);
            }
        }
    }, 60000); // Check every minute
};

// Call this in your main App component
// setupTokenMaintenance();

// import { useEffect } from 'react';
// import { setupTokenMaintenance } from './tokenMaintenance';

// function App() {
//     useEffect(() => {
//         setupTokenMaintenance();
//     }, []);

//     return (
//         // your app content
//     );
// }