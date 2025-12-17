import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import '../admin/Dashboard.css';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = () => {
        const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        const userBookings = allBookings.filter(b => b.userId === user.id);
        const sortedBookings = userBookings.sort((a, b) => b.id - a.id);
        setBookings(sortedBookings);
    };

    return (
        <div className="container fade-in" style={{ paddingTop: '2rem' }}>
            <h2>My Bookings</h2>
            <div className="bookings-list" style={{ marginTop: '2rem' }}>
                {bookings.length === 0 ? <p>No bookings found.</p> : bookings.map(booking => (
                    <div key={booking.id} className="card" style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h4 className="text-primary">Booking ID: {booking.id}</h4>
                            <p style={{ fontWeight: 'bold' }}>{booking.carBrand} {booking.carModel}</p>
                            <p>From: {booking.fromDate} To: {booking.toDate}</p>
                            <p>Status: <span style={{
                                color: booking.status === 'Approve' ? 'var(--success-color)' :
                                    booking.status === 'Reject' ? 'var(--danger-color)' : 'orange',
                                fontWeight: 'bold'
                            }}>{booking.status}</span></p>
                        </div>
                        <div>
                            <h3 className="text-secondary">₹{booking.totalPrice}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyBookings;
