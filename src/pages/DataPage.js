

import ErrorPage from '@/components/ErrorPage';
import React, { useState, useEffect } from 'react';

// Configuration
export const BASE_URL ="https://web.faithtech.co.ug";
// export const BASE_URL = "http://localhost:8000";

// API Endpoints
export const APISliderList = BASE_URL+"/api/slider/list";
export const APIContactStore = BASE_URL+"/api/contact/store";
export const APIQuotentionStore = BASE_URL+"/api/quotention/store";
export const APIServicesIctList = BASE_URL+"/api/services/list/ict";
export const APIServicesCamerasList = BASE_URL+"/api/services/list/cameras";


export const headers= {
        'Content-Type': 'multipart/form-data'
    }

// Data Storage
let cachedData = {
    homeSlidesData: [],
    ictServicesData: [],
    camerasServicesData: [],
    isLoaded: false
};

// Create a context to share loading state
export const DataContext = React.createContext();

// Custom hook to fetch and cache data
export const useApiData = () => {
const [data, setData] = useState(cachedData);
const [loading, setLoading] = useState(!cachedData.isLoaded);
const [error, setError] = useState(null);
const [progress, setProgress] = useState(0);
const [showErrorPage, setShowErrorPage] = useState(false);

useEffect(() => {
    const fetchData = async () => {
    // Skip if data is already cached
    if (cachedData.isLoaded) return;

    try {
        setLoading(true);
        setShowErrorPage(false);
        // Create an array of all endpoints
        const endpoints = [
            APISliderList,
            APIServicesIctList,
            APIServicesCamerasList
        ];

        // Initialize progress tracking
        const totalEndpoints = endpoints.length;
        let completedEndpoints = 0;

        // Update progress function
        const updateProgress = () => {
        completedEndpoints++;
        const newProgress = Math.min(95, Math.floor((completedEndpoints / totalEndpoints) * 100));
        setProgress(newProgress);
        };

        // Fetch all data in parallel with progress tracking
        const responses = await Promise.all(
        endpoints.map(endpoint =>
            fetch(endpoint)
            .then(response => {
                if (!response.ok) {
                    console.log("============>"+endpoint)
                throw new Error(`Failed to fetch ${endpoint}: ${response.status}`);
                }
                updateProgress();
                return response.json();
            })
            .catch(err => {
                console.error(`Error fetching ${endpoint}:`, err);
                throw err; // Re-throw to be caught by the outer catch
            })
        )
        );

        // Destructure all responses
        const [
            homeSlides, ictServices, camerasServices
            ] = responses;

        // Update cached data
        cachedData = {
            homeSlidesData: homeSlides?.data?.reverse() || [],
            ictServicesData: ictServices?.data?.reverse() || [],
            camerasServicesData: camerasServices?.data?.reverse() || [],
            isLoaded: true
        };

        setData(cachedData);
        setProgress(100);
        // Small delay to show 100% before hiding loader
        setTimeout(() => setLoading(false), 500);
    } catch (err) {
        console.error("Global fetch error:", err);
        setError(err);
        setLoading(false);
        setShowErrorPage(true);
    }
    };

    fetchData();
}, []);

if (showErrorPage) {
    return (
    <ErrorPage
        statusCode={503}
        title="Service Unavailable"
        message="We're having trouble connecting to our servers. Please check your network connection and try again later."
        showRetry={true}
    />
    );
}

return { data, loading, error, progress };
};

// Create a provider component
export const DataProvider = ({ children }) => {
const apiData = useApiData();

// If apiData is an ErrorPage (React element), return it directly
if (React.isValidElement(apiData)) {
    return apiData;
}

return (
    <DataContext.Provider value={apiData}>
    {children}
    </DataContext.Provider>
);
};

// Rest of the exports remain the same...
export const getCachedData = () => cachedData;
export const homeSlidesData = cachedData.homeSlidesData;
export const ictServicesData = cachedData.ictServicesData;
export const camerasServicesData = cachedData.camerasServicesData;

// Component that initializes data fetching
const DataPage = () => {
    useApiData();
    return null;
};

export default DataPage;