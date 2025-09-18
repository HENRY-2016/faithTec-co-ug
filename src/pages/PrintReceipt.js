// src/components/PrintReceipt.js
import React from 'react';
import { Button } from '@mui/material';
import { Print } from '@mui/icons-material';
import { companyInfo } from '../services/Text';
import { formatNumberWithComma } from '../utils/helpers';

const PrintReceipt = ({ orderData, disabled = false }) => {
    const handlePrint = () => {
        // Create printable HTML content
        const printContent = `
        <div style="font-family: Arial, sans-serif; max-width: 400px; margin: 0 auto;">
            <!-- Company Header -->
            <div style="text-align: center; margin-bottom: 15px;">
            <h2 style="margin-bottom: 5px;">${companyInfo.name}</h2>
            <p style="margin: 2px 0; font-size: 0.9em;">${companyInfo.address}</p>
            <p style="margin: 2px 0; font-size: 0.9em;">Tel: ${companyInfo.phone} | Email: ${companyInfo.email}</p>
            <p style="margin: 2px 0; font-size: 0.9em;">${companyInfo.website}</p>
            <p style="margin: 2px 0; font-size: 0.8em; font-weight: bold;">${companyInfo.taxId}</p>
            </div>
            
            <!-- Receipt Title -->
            <h3 style="text-align: center; border-top: 1px dashed #000; border-bottom: 1px dashed #000; 
                    padding: 5px 0; margin: 10px 0;">SALES RECEIPT</h3>
            
            <!-- Order Info -->
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <div>
                <p style="margin: 3px 0;"><strong>Date:</strong> ${new Date(orderData.date || Date.now()).toLocaleString()}</p>
                <p style="margin: 3px 0;"><strong>Receipt #:</strong> ${orderData.id || 'ON-SITE'}</p>
            </div>
            <div style="text-align: right;">
                ${orderData.customerName ? `<p style="margin: 3px 0;"><strong>Customer:</strong> ${orderData.customerName}</p>` : ''}
                ${orderData.customerPhone ? `<p style="margin: 3px 0;"><strong>Phone:</strong> ${orderData.customerPhone}</p>` : ''}
            </div>
            </div>
            
            <!-- Items Table -->
            <table style="width: 100%; border-collapse: collapse; margin: 10px 0;">
            <thead>
                <tr>
                <th style="text-align: left; border-bottom: 2px solid #000; padding: 5px 0;">Item</th>
                <th style="text-align: center; border-bottom: 2px solid #000; padding: 5px 0;">Qty</th>
                <th style="text-align: right; border-bottom: 2px solid #000; padding: 5px 0;">Price</th>
                <th style="text-align: right; border-bottom: 2px solid #000; padding: 5px 0;">Total</th>
                </tr>
            </thead>
            <tbody>
                ${orderData.items.map(item => `
                <tr>
                    <td style="border-bottom: 1px solid #eee; padding: 5px 0;">${item.name}</td>
                    <td style="text-align: center; border-bottom: 1px solid #eee; padding: 5px 0;">${formatNumberWithComma(item.quantity)}</td>
                    <td style="text-align: right; border-bottom: 1px solid #eee; padding: 5px 0;">${formatNumberWithComma(item.price)}</td>
                    <td style="text-align: right; border-bottom: 1px solid #eee; padding: 5px 0;">${formatNumberWithComma((item.price * item.quantity))}</td>
                </tr>
                `).join('')}
            </tbody>
            </table>
            
            <!-- Totals -->
            <div style="border-top: 2px dashed #000; margin-top: 10px; padding-top: 10px;">
            <div style="display: flex; justify-content: space-between; font-weight: bold; margin: 5px 0;">
                <span>Subtotal:</span>
                <span>${formatNumberWithComma(orderData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0))}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin: 5px 0;">
                <span>Tax:</span>
                <span>0.00</span> <!-- You can add tax calculation logic here -->
            </div>
            <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 1.1em; margin: 10px 0;">
                <span>TOTAL:</span>
                <span>${formatNumberWithComma(orderData.total) ||
                formatNumberWithComma(orderData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0))}</span>
            </div>
            </div>
            
            <!-- Payment Method -->
            <div style="margin: 10px 0; padding: 5px 0; border-top: 1px dashed #000; border-bottom: 1px dashed #000;">
            <p style="margin: 3px 0;"><strong>Payment Method:</strong> CASH</p> <!-- Can be dynamic -->
            <p style="margin: 3px 0;"><strong>Amount Received:</strong> ${formatNumberWithComma(orderData.total) ||
                formatNumberWithComma(orderData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0))}</p>
            <p style="margin: 3px 0;"><strong>Change:</strong> 0.00</p> <!-- Can be dynamic -->
            </div>
            
            <!-- Footer -->
            <div style="text-align: center; margin-top: 15px; font-size: 0.8em;">
            <p style="margin: 5px 0;">${companyInfo.receiptFooter}</p>
            <p style="margin: 5px 0; font-style: italic;">Items can be exchanged within 7 days with receipt</p>
            </div>
        </div>
        `;

        // Open print window
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
        <html>
            <head>
            <title>Order Receipt #${orderData.id || 'ONSITE'}</title>
            <style>
                @media print {
                body { 
                    visibility: hidden; 
                    margin: 0;
                    padding: 0;
                }
                #print-content { 
                    visibility: visible;
                    position: absolute;
                    left: 0;
                    top: 0;
                }
                @page {
                    size: auto;
                    margin: 5mm;
                }
                }
            </style>
            </head>
            <body>
            <div id="print-content">
                ${printContent}
            </div>
            <script>
                window.onload = function() {
                setTimeout(function() {
                    window.print();
                    window.close();
                }, 100);
                };
            </script>
            </body>
        </html>
        `);
        printWindow.document.close();
    };

return (
    <Button
    variant="contained"
    color="secondary"
    startIcon={<Print />}
    onClick={handlePrint}
    disabled={disabled}
    sx={{ mt: 1 }}
    >
    Print Receipt
    </Button>
);
};

export default PrintReceipt;