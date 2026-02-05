import React, { useState } from 'react';
import axios from 'axios';
import {useNavigate } from 'react-router-dom';
import { headers } from '../utilities/Env';
import "./Auth.css";
import {APIUserLogin } from '../utilities/APIS';
import { TEXT_CONNECTION_ERROR, TEXT_ERROR_INPUTS } from '../utilities/Text';
import useCustomToast from '../hooks/useToast';
import { LogoIcon } from '../assets';

const LogIn = () => {
    const showToast = useCustomToast();
    const [email, setEmail] = useState('');
    const navigate = useNavigate();
    const [password, setPassword] = useState('');

const clearForm = () =>{
    setEmail('');
    setPassword('');
}
const handleSave = async () => {
    if (!email || !password) {
        showToast("Warning", TEXT_ERROR_INPUTS, "warning");
        return;
    }

    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);


    try {
        const postRequest = await axios.post(APIUserLogin, formData, { headers });
        const response = postRequest.data;

        if (response.status === "success"){
            if (!response.data?.contact && !response.data?.email) {
                showToast("Error", "Sorry! No Records Found\n\nInvalid Email Or Password\n\nTry Again", "error");
                return;
            }

            const Details = {
                userName: response.data.name,
                userContact: response.data.contact,
                userEmail: response.data.email,
                userId: response.data.id,
                isAuthenticated: "YES"
            };
            sessionStorage.setItem('UserDetails', JSON.stringify(Details));
                showToast("Success",response.message, "success");
                clearForm();
                setTimeout(() => {
                    navigate("/dashboard")}, 2000);
            }
        else{
            showToast("Error","Unknown Server Error, Try Again", "error");
        }
    } catch (error) {
        if (error.response) {
            // Handle validation errors (422 status)
            if (error.response.status === 422) {
                const errors = error.response.data.errors;
                let errorMessages = [];
                // Collect all validation error messages
                for (const field in errors) {
                    errorMessages.push(...errors[field]);
                }
                
                // Show all error messages in toast
                showToast(
                    "Validation Error", 
                    errorMessages.join("\n"), 
                    "error"
                );
            } 
            // Handle other API errors
            else {
                showToast(
                    "Error", 
                    error.response.data.message || "An error occurred", 
                    "error"
                );
            }
        } 
        // Handle network errors
        else if (error.code === "ERR_NETWORK") {
            showToast("Connection Error", TEXT_CONNECTION_ERROR, "error");
        } 
        // Handle other unexpected errors
        else {
            showToast("Error", "An unexpected error occurred", "error");
        }
    }
};

return (
    <div className="login-container">
        <div className="login-form-section">
            <div className="login-form-container">
                <h1 className="login-form-title">Welcome Back!</h1>
                <p className="login-form-subtitle">Sign in to access your account</p>
                <div>
                    <div className="login-form-group">
                        <label htmlFor="email">Email Address</label>
                        <i className="fas fa-envelope input-icon"></i>
                        <input 
                            type="email" 
                            id="email"
                            placeholder="your@email.com" 
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="login-form-group">
                        <label htmlFor="password">Password</label>
                        <i className="fas fa-lock input-icon"></i>
                        <input 
                            type="password" 
                            id="password"
                            placeholder="••••••••" 
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button 
                        type="button" 
                        onClick={handleSave} 
                        className="login-btn"
                    >
                        -- Sign In --
                    </button>
                </div>
            </div>
        </div>
        <div className="login-branding-section">
            <div className="background-shape shape-1"></div>
            <div className="background-shape shape-2"></div>
            <div className="background-shape shape-3"></div>
            <div className="background-shape shape-4"></div>
            <div className="branding-content">
                <div className="company-logo-div">
                <center>
                    <img src={LogoIcon} alt="Prime Group Logo" />
                </center>
                </div>
                <h1 className="company-name">Faith Tech</h1>
                <div className="company-info">
                <p>Faith Technology and Surveillance Security Systems Limited</p>
                </div>
            </div>
        </div>
    </div>
);
};

export default LogIn;