import React, { useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SnackbarProvider } from 'notistack';

import CategoriesPage from './pages/CategoriesPage';
import SalesPage from './pages/SalesPage';
import HistoryPage from './pages/HistoryPage';
import Layout from './components/Layout';
import ProductsPage from './pages/ProductsPage';
import DashboardPage from './pages/DashboardPage';
import Login from './auth/LogIn';

// const theme = createTheme({
// palette: {
// 	mode: 'light',
// 	primary: {
// 	main: '#556cd6',
// 	},
// 	secondary: {
// 	main: '#19857b',
// 	},
// },
// });

const theme = createTheme ({
	palette: {
		primary: {
			main: '#1976d2',
			// light: '#fff',
		},
		secondary: {
		    main: '#2e7d32',
		},
		success: {
            light: '#4caf50',
            main: '#2e7d32',
            contrastText: '#fff',
		},
		info: {
            light: '#2196f3',
            main: '#1976d2',
            contrastText: '#fff',
		},

		background: {
            default: '#f5f5f5',
            paper: '#fff'
		},
	},
});
function App() {

return (
	<SnackbarProvider
	maxSnack={3}
	anchorOrigin={{
		vertical: 'top',
		horizontal: 'right',
	}}>
		<ThemeProvider theme={theme}>
		<CssBaseline />
		<Router>
			<Routes>
				<Route path="/" element={<Login/>} />
			<Route element={<Layout />}>
				<Route path="/dashboard" element={<DashboardPage />} />
				<Route path="/sales" element={<SalesPage />} />
				<Route path="/products" element={<ProductsPage />} />
				<Route path="/categories" element={<CategoriesPage />} />
				<Route path="/history" element={<HistoryPage />} />
			</Route>
			</Routes>
		</Router>
		</ThemeProvider>
	</SnackbarProvider>
);
}

export default App;