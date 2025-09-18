import React from 'react';
import { Navigate } from 'react-router-dom';
import { isTokenValid } from './authHelpers';

const ProtectedRoute = ({ children }) => {
    const isAuthenticated = isTokenValid();

    if (!isAuthenticated) {
        // Redirect to login if not authenticated
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;

// 6. Usage in App Router
// javascript
// // App.jsx
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import ProtectedRoute from './ProtectedRoute';
// import Dashboard from './Dashboard';
// import Login from './Login';

// function App() {
//     return (
//         <Router>
//             <Routes>
//                 <Route path="/login" element={<Login />} />
//                 <Route path="/dashboard" element={
//                     <ProtectedRoute>
//                         <Dashboard />
//                     </ProtectedRoute>
//                 } />
//                 {/* Add other protected routes */}
//             </Routes>
//         </Router>
//     );
// }