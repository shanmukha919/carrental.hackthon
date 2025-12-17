import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import '../admin/Dashboard.css';
import './CustomerDashboard.css';

const CustomerDashboard = () => {
    const [cars, setCars] = useState([]);
    const [filteredCars, setFilteredCars] = useState([]);

    // Filter States
    const [search, setSearch] = useState('');
    const [selectedType, setSelectedType] = useState('All');
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [selectedFuel, setSelectedFuel] = useState([]);
    const [selectedTransmission, setSelectedTransmission] = useState([]);
    const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
    const [sortBy, setSortBy] = useState('newest');
    const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem('likedCars')) || []);
    const [showFilters, setShowFilters] = useState(false);

    const navigate = useNavigate();

    // Car types with icons
    const carTypes = [
        { name: 'All', icon: '🚘', description: 'All Vehicles' },
        { name: 'SUV', icon: '🚙', description: 'Spacious & Powerful' },
        { name: 'Sedan', icon: '🚗', description: 'Comfortable & Elegant' },
        { name: 'Electric', icon: '⚡', description: 'Eco-Friendly' }
    ];

    // Derived lists for filter options
    const brands = [...new Set(cars.map(car => car.brand))];
    const fuelTypes = [...new Set(cars.map(car => car.fuelType))];
    const transmissions = [...new Set(cars.map(car => car.transmission))];

    useEffect(() => {
        fetchCars();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [cars, search, selectedType, selectedBrands, selectedFuel, selectedTransmission, priceRange, sortBy]);

    useEffect(() => {
        localStorage.setItem('likedCars', JSON.stringify(favorites));
    }, [favorites]);

    const fetchCars = () => {
        // Simulate fetching from backend
        let storedCars = JSON.parse(localStorage.getItem('cars') || '[]');

        // Seed some data if empty
        if (storedCars.length === 0) {
            storedCars = [
                { id: 1, brand: 'Toyota', model: 'Fortuner', year: 2023, color: 'White', pricePerDay: 5000, fuelType: 'Diesel', transmission: 'Automatic', imageUrl: 'https://imgd.aeplcdn.com/1056x594/n/cw/ec/44709/fortuner-exterior-right-front-three-quarter-19.jpeg?q=80', description: 'Powerful SUV for all terrains' },
                { id: 2, brand: 'Hyundai', model: 'Creta', year: 2022, color: 'Black', pricePerDay: 3500, fuelType: 'Petrol', transmission: 'Automatic', imageUrl: 'https://imgd.aeplcdn.com/1056x594/n/cw/ec/141115/creta-exterior-right-front-three-quarter.jpeg?isig=0&q=80', description: 'Compact SUV' },
                { id: 3, brand: 'Maruti Suzuki', model: 'Swift', year: 2023, color: 'Red', pricePerDay: 2000, fuelType: 'Petrol', transmission: 'Manual', imageUrl: 'https://imgd.aeplcdn.com/1056x594/n/cw/ec/54399/swift-exterior-right-front-three-quarter-64.jpeg?isig=0&q=80', description: 'City hatchback' },
                { id: 4, brand: 'Mahindra', model: 'Thar', year: 2023, color: 'Grey', pricePerDay: 5500, fuelType: 'Diesel', transmission: 'Manual', imageUrl: 'https://imgd.aeplcdn.com/1056x594/n/cw/ec/40087/thar-exterior-right-front-three-quarter-11.jpeg?q=80', description: 'The off-road king' },
                { id: 5, brand: 'Tata', model: 'Nexon EV', year: 2022, color: 'Blue', pricePerDay: 3000, fuelType: 'Electric', transmission: 'Automatic', imageUrl: '/tata_nexon_ev.png', description: 'Electric SUV' }
            ];
            localStorage.setItem('cars', JSON.stringify(storedCars));
        } else {
            // Fix for broken Tata Nexon Image if it exists in storage
            const updatedCars = storedCars.map(car => {
                if (car.id === 5 && (car.imageUrl.includes('imgd.aeplcdn.com') || !car.imageUrl)) {
                    return { ...car, imageUrl: '/tata_nexon_ev.png' };
                }
                return car;
            });

            // Check if any change happened before writing to avoid loops if useEffect dependency filtering works (it doesn't depend on storage content directly but better safe)
            if (JSON.stringify(updatedCars) !== JSON.stringify(storedCars)) {
                storedCars = updatedCars;
                localStorage.setItem('cars', JSON.stringify(storedCars));
            }
        }

        // Filter out unavailable cars
        const availableCars = storedCars.filter(car => car.isAvailable !== false);

        setCars(availableCars);
        setFilteredCars(availableCars);
    };

    const toggleFavorite = (e, carId) => {
        e.stopPropagation();
        if (favorites.includes(carId)) {
            setFavorites(favorites.filter(id => id !== carId));
        } else {
            setFavorites([...favorites, carId]);
        }
    };

    const handleCheckboxChange = (e, setFunction, list) => {
        const value = e.target.value;
        if (e.target.checked) {
            setFunction([...list, value]);
        } else {
            setFunction(list.filter(item => item !== value));
        }
    };

    const applyFilters = () => {
        let result = [...cars];

        // Type Filter
        if (selectedType !== 'All') {
            result = result.filter(car => {
                const carDesc = car.description?.toLowerCase() || '';
                const carModel = car.model?.toLowerCase() || '';
                const type = selectedType.toLowerCase();

                if (type === 'electric') {
                    return car.fuelType?.toLowerCase().includes('electric') || carDesc.includes('electric') || carDesc.includes('ev');
                } else if (type === 'luxury') {
                    return carDesc.includes('luxury') || carDesc.includes('premium') || car.brand?.toLowerCase().includes('bmw');
                }
                return carDesc.includes(type) || carModel.includes(type);
            });
        }

        // Search
        if (search) {
            const term = search.toLowerCase();
            result = result.filter(car =>
                car.brand.toLowerCase().includes(term) ||
                car.model.toLowerCase().includes(term) ||
                car.color.toLowerCase().includes(term)
            );
        }

        // Brand Filter
        if (selectedBrands.length > 0) {
            result = result.filter(car => selectedBrands.includes(car.brand));
        }

        // Fuel Filter
        if (selectedFuel.length > 0) {
            result = result.filter(car => selectedFuel.includes(car.fuelType));
        }

        // Transmission Filter
        if (selectedTransmission.length > 0) {
            result = result.filter(car => selectedTransmission.includes(car.transmission));
        }

        // Price Filter
        result = result.filter(car => car.pricePerDay >= priceRange.min && car.pricePerDay <= priceRange.max);

        // Sorting
        if (sortBy === 'lowest') {
            result.sort((a, b) => a.pricePerDay - b.pricePerDay);
        } else if (sortBy === 'highest') {
            result.sort((a, b) => b.pricePerDay - a.pricePerDay);
        } else if (sortBy === 'newest') {
            result.sort((a, b) => b.year - a.year);
        } else if (sortBy === 'name') {
            result.sort((a, b) => a.brand.localeCompare(b.brand));
        }

        setFilteredCars(result);
    };

    return (
        <div className="customer-dashboard-container fade-in">
            {/* Car Type Selection */}
            <div className="type-selection-section">
                <h2 className="section-title">Choose Your <span className="text-primary">Ride Type</span></h2>
                <div className="type-cards-grid">
                    {carTypes.map(type => (
                        <div
                            key={type.name}
                            className={`type-card ${selectedType === type.name ? 'active' : ''}`}
                            onClick={() => setSelectedType(type.name)}
                        >
                            <div className="type-icon">{type.icon}</div>
                            <h3>{type.name}</h3>
                            <p>{type.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Top Action Bar */}
            <div className="top-action-bar">
                <div className="action-bar-left">
                    <button
                        className={`filter-toggle-btn ${showFilters ? 'active' : ''}`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <span className="filter-icon">🔍</span>
                        Filters
                    </button>
                    <span className="results-count">{filteredCars.length} cars available</span>
                </div>
                <div className="action-bar-right">
                    <label className="sort-label">Sort by:</label>
                    <select
                        className="sort-select"
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value)}
                    >
                        <option value="newest">Newest First</option>
                        <option value="lowest">Price: Low to High</option>
                        <option value="highest">Price: High to Low</option>
                        <option value="name">Name (A-Z)</option>
                    </select>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="dashboard-main-content">
                {/* Collapsible Filter Sidebar */}
                {showFilters && (
                    <aside className="filters-sidebar-compact">
                        <div className="filter-header">
                            <h3>Filters</h3>
                            <button className="close-filters" onClick={() => setShowFilters(false)}>✕</button>
                        </div>

                        {/* Search */}
                        <div className="filter-section">
                            <input
                                type="text"
                                placeholder="Search cars..."
                                className="form-input"
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                        </div>

                        {/* Price Range */}
                        <div className="filter-section">
                            <div className="filter-title">Price Range (₹)</div>
                            <div className="price-inputs">
                                <input
                                    type="number"
                                    className="price-field"
                                    placeholder="Min"
                                    value={priceRange.min}
                                    onChange={e => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                                />
                                <span style={{ color: 'var(--text-muted)' }}>-</span>
                                <input
                                    type="number"
                                    className="price-field"
                                    placeholder="Max"
                                    value={priceRange.max}
                                    onChange={e => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                                />
                            </div>
                        </div>

                        {/* Brands */}
                        {brands.length > 0 && (
                            <div className="filter-section">
                                <div className="filter-title">Brands</div>
                                <div className="checkbox-group">
                                    {brands.map(brand => (
                                        <label key={brand} className="checkbox-label">
                                            <input
                                                type="checkbox"
                                                value={brand}
                                                checked={selectedBrands.includes(brand)}
                                                onChange={e => handleCheckboxChange(e, setSelectedBrands, selectedBrands)}
                                            />
                                            {brand}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Transmission */}
                        {transmissions.length > 0 && (
                            <div className="filter-section">
                                <div className="filter-title">Transmission</div>
                                <div className="checkbox-group">
                                    {transmissions.map(type => (
                                        <label key={type} className="checkbox-label">
                                            <input
                                                type="checkbox"
                                                value={type}
                                                checked={selectedTransmission.includes(type)}
                                                onChange={e => handleCheckboxChange(e, setSelectedTransmission, selectedTransmission)}
                                            />
                                            {type}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Fuel Type */}
                        {fuelTypes.length > 0 && (
                            <div className="filter-section">
                                <div className="filter-title">Fuel Type</div>
                                <div className="checkbox-group">
                                    {fuelTypes.map(type => (
                                        <label key={type} className="checkbox-label">
                                            <input
                                                type="checkbox"
                                                value={type}
                                                checked={selectedFuel.includes(type)}
                                                onChange={e => handleCheckboxChange(e, setSelectedFuel, selectedFuel)}
                                            />
                                            {type}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        <button
                            className="btn btn-primary w-full"
                            onClick={() => {
                                setSearch('');
                                setSelectedBrands([]);
                                setSelectedFuel([]);
                                setSelectedTransmission([]);
                                setPriceRange({ min: 0, max: 10000 });
                            }}
                        >
                            Clear All Filters
                        </button>
                    </aside>
                )}

                {/* Cars Grid */}
                <div className={`cars-display-area ${showFilters ? 'with-sidebar' : ''}`}>
                    <div className="cars-grid-modern">
                        {filteredCars.map(car => (
                            <div key={car.id} className="car-card-modern card" onClick={() => navigate(`/customer/book/${car.id}`)} style={{ cursor: 'pointer' }}>
                                <button
                                    className={`favorite-btn ${favorites.includes(car.id) ? 'active' : ''}`}
                                    onClick={(e) => toggleFavorite(e, car.id)}
                                    title="Add to Favorites"
                                >
                                    ♥
                                </button>
                                <div className="car-image" style={{ backgroundImage: `url(${car.imageUrl})` }}></div>
                                <div className="car-details">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div>
                                            <h3>{car.brand} {car.model}</h3>
                                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0.3rem 0' }}>{car.color}</p>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <p className="car-price" style={{ marginBottom: '0', fontSize: '1.4rem' }}>₹{car.pricePerDay}</p>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>/ day</span>
                                        </div>
                                    </div>

                                    <div className="feature-tags">
                                        <span className="feature-tag">{car.year}</span>
                                        <span className="feature-tag">{car.transmission}</span>
                                        <span className="feature-tag">{car.fuelType}</span>
                                    </div>

                                    <button className="btn btn-primary w-full" style={{ marginTop: '1rem' }}>Book Now</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredCars.length === 0 && (
                        <div className="empty-state">
                            <div className="empty-icon">🚗</div>
                            <h3>No cars found</h3>
                            <p>Try adjusting your filters or selecting a different car type</p>
                            <button
                                className="btn btn-primary"
                                onClick={() => {
                                    setSelectedType('All');
                                    setSearch('');
                                    setSelectedBrands([]);
                                    setSelectedFuel([]);
                                    setSelectedTransmission([]);
                                    setPriceRange({ min: 0, max: 10000 });
                                }}
                            >
                                Reset All Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CustomerDashboard;
