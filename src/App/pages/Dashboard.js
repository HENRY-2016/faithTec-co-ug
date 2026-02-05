import React, { useEffect, useState } from 'react';
import "../utilities/Main.css";
import axios from 'axios';
import useCustomToast from '../hooks/useToast';
import { headers } from '../utilities/Env';
import { TEXT_CONNECTION_ERROR, TEXT_DATA_LOADED } from '../utilities/Text';
// import { APIDashboardAssetsManager } from '../utilities/APIS';
import { useNavigate } from 'react-router-dom';
import { formatNumberWithComma } from '../utilities/Functions';

const Dashboard = () => {
    const [pageData, setpageData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const showToast = useCustomToast();
    const navigate = useNavigate();

    useEffect(() => {
        // fetchData();
    }, []);

    // const fetchData = async () => {
    //     setLoading(true);
    //     setError(null);

    //     try {
    //         const [pageDatResponse] = await Promise.all([
    //             axios.get(APIDashboardAssetsManager, { headers }),
    //         ]);
            
    //         const pageData = Array.isArray(pageDatResponse.data.data) 
    //             ? pageDatResponse.data.data : [];
    //         setpageData(pageData);

    //         showToast("Success", TEXT_DATA_LOADED, "success");
    //     } catch (error) {
    //         let errorMessage = "Failed to load data";
            
    //         if (error.response) {
    //             errorMessage = error.response.data.message || error.message;
    //         } 
    //         else if (error.code === "ERR_NETWORK") {
    //             errorMessage = TEXT_CONNECTION_ERROR;
    //         }
            
    //         setError(errorMessage);
    //         showToast("Error", errorMessage, "error");
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // const goToPropertyAssets = () => {
    //     navigate('/assets-manager-property-assets');
    // };


    if (loading) return <div>Loading...</div>;
    if (error) return showToast("Error", error, "error");

    return (
        <div>
            {pageData.map((item, index) => (
                <div key={index}>
                    <div className="assets-stats">
                        <div className="stat-card">
                            <div className="icon"><i className="fas fa-map"></i></div>
                            <div className="number">{formatNumberWithComma(item.locations)}</div>
                            <div className="label">Locations</div>
                        </div>
                        <div className="stat-card">
                            <div className="icon"><i className="fas fa-home"></i></div>
                            <div className="number">{formatNumberWithComma(item.properties)}</div>
                            <div className="label">Properties/Buildings</div>
                        </div>
                        <div className="stat-card">
                            <div className="icon"><i className="fas fa-gavel"></i></div>
                            <div className="number">{formatNumberWithComma(item.custody)}</div>
                            <div className="label">In Custody/Dispute</div>
                        </div>
                        <div className="stat-card">
                            <div className="icon"><i className="fas fa-dollar-sign"></i></div>
                            <div className="number">{formatNumberWithComma(item.estimatedValue)}</div>
                            <div className="label">Total Value</div>
                        </div>
                    </div>
                </div>
            ))}

            <div className="card">
                <div className="card-header">
                    <div className="card-title">Dashboard Overview</div>
                    {/* <div className="card-actions">
                        <button onClick={goToPropertyAssets} className="btn btn-primary">
                            <i className="fas fa-plus"></i> Add New Property
                        </button>
                    </div> */}
                </div>

            </div>
        </div>
    );
};

export default Dashboard;