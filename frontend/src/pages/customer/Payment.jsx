import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Payment.css';

const Payment = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [bookingDetails, setBookingDetails] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        if (state && state.booking) {
            setBookingDetails(state.booking);
        } else {
            // If no booking data, redirect back to home or dashboard
            navigate('/customer/dashboard');
        }
    }, [state, navigate]);

    const handlePayment = () => {
        setIsProcessing(true);

        // Simulate payment verification and processing
        setTimeout(() => {
            // Save booking to localStorage
            const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');

            // Ensure status is confirmed or pending approval depending on workflow
            // User requested "proceed to booking" which usually means confirmed after payment
            // checking previous logic, it was 'Pending'. Let's keep it 'Pending' for admin approval or 'Approved' if payment is instant. 
            // Usually car rentals need admin confirmation. Let's keep 'Pending' but maybe add a 'Paid' flag if we want.
            // For now, sticking to previous structure.

            bookings.push(bookingDetails);
            localStorage.setItem('bookings', JSON.stringify(bookings));

            setIsProcessing(false);
            // Redirect to bookings page
            navigate('/customer/bookings');
        }, 2000);
    };

    if (!bookingDetails) return <div className="text-center mt-5">Loading Payment Details...</div>;

    return (
        <div className="payment-container fade-in">
            <div className="payment-card">
                <div className="payment-header">
                    <h2>Complete Your Payment</h2>
                    <p>Scan the QR code to pay instantly</p>
                </div>

                <div className="amount-section">
                    <span className="label">Total Amount</span>
                    <span className="value">₹{bookingDetails.totalPrice}</span>
                </div>

                <div className="qr-section">
                    <div className="qr-frame">
                        <img
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=rentcar@upi&pn=RentCar&am=${bookingDetails.totalPrice}&cu=INR`}
                            alt="Payment QR Code"
                            className="qr-code"
                        />
                    </div>
                    <p className="scan-instruction">Scan with any UPI App (GPay, PhonePe, Paytm)</p>
                </div>

                <div className="payment-methods">
                    <h3>Other Payment Methods</h3>
                    <div className="methods-grid">
                        <div className="method-item disabled">
                            <span className="icon">💳</span>
                            <span>Credit/Debit Card</span>
                            <span className="badge">Coming Soon</span>
                        </div>
                        <div className="method-item disabled">
                            <span className="icon">🏦</span>
                            <span>Net Banking</span>
                            <span className="badge">Coming Soon</span>
                        </div>
                    </div>
                </div>

                <button
                    className="pay-btn"
                    onClick={handlePayment}
                    disabled={isProcessing}
                >
                    {isProcessing ? 'Processing...' : `Verify & Pay ₹${bookingDetails.totalPrice}`}
                </button>
            </div>
        </div>
    );
};

export default Payment;
