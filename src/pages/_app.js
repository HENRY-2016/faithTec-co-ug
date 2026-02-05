import '../styles/globals.css';
import '../styles/vendor/bootstrap/css/bootstrap.min.css'
import '../styles/vendor/bootstrap-icons/bootstrap-icons.css'



import { DataProvider } from './DataPage';
import '../styles/globals.css';
import ErrorPage from '@/components/ErrorPage';
function MyApp({ Component, pageProps }) {
	if (pageProps.error) {
		return <ErrorPage
			statusCode={pageProps.error.statusCode || 500}
			message={pageProps.error.message}
		/>;
	}
	return (
		<DataProvider>
		<Component {...pageProps} />
		</DataProvider>
	);
}

export default MyApp;