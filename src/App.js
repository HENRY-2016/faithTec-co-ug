import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SnackbarProvider } from 'notistack';
import MainLayout from './App/navigation/MainLayout';
import LogIn from './App/auth/Login';
import Register from './App/auth/Register';
import MainPages from './App/pages/MainPages';
import CamerasPages from './App/pages/CamerasPages';
import ICTPages from './App/pages/ICTPages';




function App() {

return (
	<SnackbarProvider
	maxSnack={3}
	anchorOrigin={{
		vertical: 'top',
		horizontal: 'right',
	}}>


	{/* <AuthProvider>		 */}
		<Router>
		<Routes>
			<Route path="/" element={<LogIn />} />

			<Route path="/register" element={<Register />} />
			<Route path="/*" element={
				<MainLayout>
					<Routes>

						<Route path="/main-pages" element={<MainPages />} />

						<Route path="/cameras" element={<CamerasPages />} />
						<Route path="/ict" element={<ICTPages />} />

					</Routes>
				</MainLayout>
			} />
		</Routes>
	</Router>
	{/* </AuthProvider> */}
</SnackbarProvider>
);
}
export default App;
