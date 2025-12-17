package com.carrental.configuration;

import com.carrental.entity.Car;
import com.carrental.entity.User;
import com.carrental.enums.UserRole;
import com.carrental.repository.CarRepository;
import com.carrental.repository.UserRepository;
import com.carrental.repository.BookingRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

        private final CarRepository carRepository;
        private final UserRepository userRepository;
        private final BookingRepository bookingRepository;

        public DataSeeder(CarRepository carRepository, UserRepository userRepository,
                        BookingRepository bookingRepository) {
                this.carRepository = carRepository;
                this.userRepository = userRepository;
                this.bookingRepository = bookingRepository;
        }

        @Override
        public void run(String... args) throws Exception {
                // Create default admin user if not exists
                if (userRepository.findByEmail("admin@carrentalx.com").isEmpty()) {
                        User admin = new User();
                        admin.setName("Admin");
                        admin.setEmail("admin@carrentalx.com");
                        admin.setPassword("admin123");
                        admin.setRole(UserRole.ADMIN);
                        userRepository.save(admin);
                        System.out.println("Default admin user created successfully!");
                        System.out.println("Email: admin@carrentalx.com");
                        System.out.println("Password: admin123");
                }

                // Clear existing bookings and cars, then seed new ones
                bookingRepository.deleteAll();
                System.out.println("Cleared existing bookings from database");
                carRepository.deleteAll();
                System.out.println("Cleared existing cars from database");

                List<Car> cars = Arrays.asList(
                                // SUVs (10 cars)
                                createCar("Tata", "Nexon", "SUV", "Blue", "Manual", "Petrol", 2024, 3500L,
                                                "5-Star safety rated compact SUV with bold design and premium features.",
                                                "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Hyundai", "Creta", "SUV", "White", "Automatic", "Diesel", 2024,
                                                4500L,
                                                "The ultimate mid-size SUV. Premium interiors and smooth drive.",
                                                "https://images.unsplash.com/photo-1620883659223-9523cb0db75e?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Mahindra", "Thar", "SUV", "Black", "Manual", "Diesel", 2024, 5500L,
                                                "Explore the impossible. 4x4 off-road beast with legendary capability.",
                                                "https://images.unsplash.com/photo-1619864273822-e2d1264c1257?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Mahindra", "Scorpio", "SUV", "Silver", "Manual", "Diesel", 2023,
                                                4800L,
                                                "The SUV that started it all. Rugged, powerful, and reliable.",
                                                "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Mahindra", "XUV700", "SUV", "Red", "Automatic", "Petrol", 2024,
                                                6000L,
                                                "Hello AdrenoX. The smart SUV with ADAS level 2 and premium tech.",
                                                "https://images.unsplash.com/photo-1633511048108-723223cb290e?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Tata", "Punch", "SUV", "Orange", "Manual", "Petrol", 2024, 3000L,
                                                "India's safest micro-SUV. Compact yet spacious with 5-star safety.",
                                                "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Maruti Suzuki", "Brezza", "SUV", "Grey", "Automatic", "Petrol", 2024,
                                                3800L,
                                                "Hot and Techy. Compact SUV for the modern generation.",
                                                "https://images.unsplash.com/photo-1590362891991-f776e73c8801?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Kia", "Seltos", "SUV", "White", "Automatic", "Diesel", 2024, 4700L,
                                                "Badass by design. Feature-loaded mid-size SUV with connected tech.",
                                                "https://images.unsplash.com/photo-1625043484555-48fa134d1bc9?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Kia", "Sonet", "SUV", "Red", "Automatic", "Petrol", 2024, 3600L,
                                                "Bold and beautiful compact SUV with segment-first features.",
                                                "https://images.unsplash.com/photo-1609529669235-c07e4e1bd6e9?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Toyota", "Fortuner", "SUV", "Black", "Automatic", "Diesel", 2024,
                                                8000L,
                                                "The power to lead. Rugged, reliable, and dominating presence.",
                                                "https://images.unsplash.com/photo-1605218427360-192534ce64dc?q=80&w=1000&auto=format&fit=crop"),

                                // Sedans (8 cars)
                                createCar("Maruti Suzuki", "Dzire", "Sedan", "Silver", "Manual", "Petrol", 2024,
                                                2800L,
                                                "India's favorite sedan. Fuel efficient and spacious.",
                                                "https://images.unsplash.com/photo-1555215695-3004980adade?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Hyundai", "Verna", "Sedan", "White", "Automatic", "Petrol", 2024,
                                                4200L,
                                                "Sensuous sportiness. Premium sedan with cutting-edge technology.",
                                                "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Honda", "City", "Sedan", "Grey", "Automatic", "Petrol", 2024, 4000L,
                                                "The original sedan. Class, comfort, and performance in one.",
                                                "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Volkswagen", "Virtus", "Sedan", "Blue", "Automatic", "Petrol", 2024,
                                                4500L,
                                                "German engineering meets Indian roads. Premium and powerful.",
                                                "https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Skoda", "Slavia", "Sedan", "Red", "Automatic", "Petrol", 2024, 4400L,
                                                "Simply clever. European design with dynamic performance.",
                                                "https://images.unsplash.com/photo-1560942475-i1b913d80638d?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Honda", "Amaze", "Sedan", "White", "Manual", "Petrol", 2023, 2900L,
                                                "Amazing value. Compact sedan with spacious interiors.",
                                                "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Hyundai", "Aura", "Sedan", "Silver", "Manual", "Petrol", 2024, 2700L,
                                                "Brilliant compact sedan with modern styling and features.",
                                                "https://images.unsplash.com/photo-1627454819213-1b913d80638d?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Maruti", "Ciaz", "Sedan", "Brown", "Automatic", "Petrol", 2023,
                                                3200L,
                                                "Crafted futurism. Spacious sedan with premium comfort.",
                                                "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=1000&auto=format&fit=crop"),

                                // Electric (4 cars)
                                createCar("Tata", "Nexon EV", "Electric SUV", "Blue", "Automatic", "Electric",
                                                2024, 3800L,
                                                "India's best-selling electric SUV. 400+ km range with fast charging.",
                                                "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Tata", "Tiago EV", "Electric Hatchback", "White", "Automatic",
                                                "Electric", 2024, 2500L,
                                                "India's most affordable EV. Perfect for city commutes.",
                                                "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1000&auto=format&fit=crop"),

                                createCar("MG", "Comet EV", "Electric Hatchback", "Green", "Automatic",
                                                "Electric", 2024, 2200L,
                                                "Cute and compact electric car. Ideal for urban mobility.",
                                                "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1000&auto=format&fit=crop"),

                                createCar("Mahindra", "XUV400", "Electric SUV", "Red", "Automatic", "Electric",
                                                2024, 4500L,
                                                "Born electric. Powerful electric SUV with thrilling performance.",
                                                "https://images.unsplash.com/photo-1625043484555-48fa134d1bc9?q=80&w=1000&auto=format&fit=crop"));

                carRepository.saveAll(cars);
                System.out.println("Default cars seeded successfully! Total: " + cars.size() + " cars");
                System.out.println("SUVs: 10 | Sedans: 8 | Electric: 4");
        }

        private Car createCar(String brand, String model, String type, String color, String transmission,
                        String fuelType,
                        int year, Long price, String description, String image) {
                Car car = new Car();
                car.setBrand(brand);
                car.setModel(model);
                car.setColor(color);
                car.setTransmission(transmission);
                car.setFuelType(fuelType);
                car.setYear(year);
                car.setPricePerDay(BigDecimal.valueOf(price));
                car.setDescription(description);
                car.setImageUrl(image);
                car.setAvailable(true);
                return car;
        }
}
