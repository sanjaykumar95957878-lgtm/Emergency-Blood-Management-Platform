const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');
const Hospital = require('../models/Hospital');
const Ambulance = require('../models/Ambulance');

const seedDatabase = async (shouldDisconnect = false) => {
    try {
        // Clear existing data
        await User.deleteMany({});
        await Hospital.deleteMany({});
        await Ambulance.deleteMany({});
        console.log('Cleared existing data');

        // Create hospital admin users
        const adminPassword = await bcrypt.hash('password123', 12);

        const admin1 = await User.create({
            name: 'Dr. Rajesh Kumar',
            email: 'admin@aiims.com',
            password: 'password123',
            role: 'hospital_admin',
            phone: '+91-9876543210'
        });

        const admin2 = await User.create({
            name: 'Dr. Priya Sharma',
            email: 'admin@apollo.com',
            password: 'password123',
            role: 'hospital_admin',
            phone: '+91-9876543211'
        });

        const admin3 = await User.create({
            name: 'Dr. Suresh Patel',
            email: 'admin@fortis.com',
            password: 'password123',
            role: 'hospital_admin',
            phone: '+91-9876543212'
        });

        // Create patient user
        const patient = await User.create({
            name: 'Arjun Mehta',
            email: 'patient@demo.com',
            password: 'password123',
            role: 'patient',
            phone: '+91-9876543213',
            bloodType: 'O+'
        });

        // Create ambulance driver
        const driver = await User.create({
            name: 'Ravi Ambulance Driver',
            email: 'driver@demo.com',
            password: 'password123',
            role: 'ambulance',
            phone: '+91-9876543214'
        });

        // Create hospitals (Coimbatore area coordinates)
        const hospital1 = await Hospital.create({
            name: 'KMCH (Kovai Medical Center)',
            address: 'Avinashi Road, Coimbatore, Tamil Nadu 641014',
            location: { type: 'Point', coordinates: [77.0601, 11.0475] },
            phone: '+91-422-4323262',
            email: 'emergency@kmch.ac.in',
            type: 'private',
            emergencyCapacity: 50,
            currentEmergencyLoad: 12,
            onDutyDoctors: 8,
            specializations: ['cardiology', 'neurology', 'trauma', 'burns', 'pediatrics'],
            bloodInventory: [
                { type: 'A+', units: 25, criticalLevel: 5 },
                { type: 'A-', units: 8, criticalLevel: 3 },
                { type: 'B+', units: 30, criticalLevel: 5 },
                { type: 'B-', units: 4, criticalLevel: 3 },
                { type: 'AB+', units: 12, criticalLevel: 3 },
                { type: 'AB-', units: 2, criticalLevel: 2 },
                { type: 'O+', units: 35, criticalLevel: 8 },
                { type: 'O-', units: 6, criticalLevel: 5 }
            ],
            isAcceptingEmergencies: true,
            averageResponseTime: 10,
            adminId: admin1._id
        });

        const hospital2 = await Hospital.create({
            name: 'PSG Hospitals',
            address: 'Avinashi Road, Peelamedu, Coimbatore, 641004',
            location: { type: 'Point', coordinates: [77.0270, 11.0267] },
            phone: '+91-422-2570170',
            email: 'emergency@psghospitals.com',
            type: 'private',
            emergencyCapacity: 30,
            currentEmergencyLoad: 8,
            onDutyDoctors: 6,
            specializations: ['cardiology', 'orthopedics', 'obstetrics', 'neurology'],
            bloodInventory: [
                { type: 'A+', units: 15, criticalLevel: 5 },
                { type: 'A-', units: 3, criticalLevel: 3 },
                { type: 'B+', units: 18, criticalLevel: 5 },
                { type: 'B-', units: 2, criticalLevel: 2 },
                { type: 'AB+', units: 7, criticalLevel: 3 },
                { type: 'AB-', units: 1, criticalLevel: 2 },
                { type: 'O+', units: 20, criticalLevel: 8 },
                { type: 'O-', units: 3, criticalLevel: 3 }
            ],
            isAcceptingEmergencies: true,
            averageResponseTime: 12,
            adminId: admin2._id
        });

        const hospital3 = await Hospital.create({
            name: 'G.K.N.M. Hospital',
            address: 'P.N. Palayam, Coimbatore, Tamil Nadu 641037',
            location: { type: 'Point', coordinates: [76.9836, 11.0062] },
            phone: '+91-422-4211000',
            email: 'emergency@gknm.com',
            type: 'private',
            emergencyCapacity: 25,
            currentEmergencyLoad: 20,
            onDutyDoctors: 3,
            specializations: ['trauma', 'orthopedics', 'burns'],
            bloodInventory: [
                { type: 'A+', units: 10, criticalLevel: 5 },
                { type: 'A-', units: 2, criticalLevel: 3 },
                { type: 'B+', units: 8, criticalLevel: 5 },
                { type: 'B-', units: 1, criticalLevel: 2 },
                { type: 'AB+', units: 4, criticalLevel: 3 },
                { type: 'AB-', units: 0, criticalLevel: 2 },
                { type: 'O+', units: 12, criticalLevel: 8 },
                { type: 'O-', units: 2, criticalLevel: 3 }
            ],
            isAcceptingEmergencies: true,
            averageResponseTime: 15,
            adminId: admin3._id
        });

        const hospital4 = await Hospital.create({
            name: 'Coimbatore Medical College Hospital (CMCH)',
            address: 'Trichy Road, Coimbatore, Tamil Nadu 641018',
            location: { type: 'Point', coordinates: [76.9723, 11.0006] },
            phone: '+91-422-2301393',
            email: 'emergency@cmch.gov.in',
            type: 'government',
            emergencyCapacity: 40,
            currentEmergencyLoad: 5,
            onDutyDoctors: 10,
            specializations: ['trauma', 'burns', 'obstetrics', 'pediatrics', 'respiratory'],
            bloodInventory: [
                { type: 'A+', units: 40, criticalLevel: 8 },
                { type: 'A-', units: 10, criticalLevel: 4 },
                { type: 'B+', units: 45, criticalLevel: 8 },
                { type: 'B-', units: 8, criticalLevel: 4 },
                { type: 'AB+', units: 15, criticalLevel: 4 },
                { type: 'AB-', units: 5, criticalLevel: 3 },
                { type: 'O+', units: 50, criticalLevel: 10 },
                { type: 'O-', units: 12, criticalLevel: 6 }
            ],
            isAcceptingEmergencies: true,
            averageResponseTime: 8,
            adminId: admin1._id
        });

        // Update admin users with hospital IDs
        await User.findByIdAndUpdate(admin1._id, { hospitalId: hospital1._id });
        await User.findByIdAndUpdate(admin2._id, { hospitalId: hospital2._id });
        await User.findByIdAndUpdate(admin3._id, { hospitalId: hospital3._id });

        // Create ambulances
        await Ambulance.create([
            {
                vehicleNumber: 'TN-37-AM-0001',
                driverId: driver._id,
                driverName: 'Ravi Kumar',
                phone: '+91-9876543214',
                type: 'advanced',
                currentLocation: { type: 'Point', coordinates: [76.9666, 11.0183] },
                locationAddress: 'Gandhipuram, Coimbatore',
                status: 'available',
                assignedHospitalId: hospital1._id,
                equipment: ['Defibrillator', 'Oxygen', 'IV Kit', 'Stretcher']
            },
            {
                vehicleNumber: 'TN-37-AM-0002',
                driverName: 'Suresh Singh',
                phone: '+91-9876543215',
                type: 'mobile_icu',
                currentLocation: { type: 'Point', coordinates: [77.0270, 11.0267] },
                locationAddress: 'Peelamedu, Coimbatore',
                status: 'available',
                assignedHospitalId: hospital2._id,
                equipment: ['ICU Equipment', 'Ventilator', 'Cardiac Monitor', 'Defibrillator']
            },
            {
                vehicleNumber: 'TN-37-AM-0003',
                driverName: 'Mohan Lal',
                phone: '+91-9876543216',
                type: 'basic',
                currentLocation: { type: 'Point', coordinates: [76.9500, 11.0000] },
                locationAddress: 'RS Puram, Coimbatore',
                status: 'available',
                assignedHospitalId: hospital3._id,
                equipment: ['First Aid Kit', 'Oxygen', 'Stretcher']
            }
        ]);

        console.log('✅ Seed data created successfully!');
        if (shouldDisconnect) {
            await mongoose.disconnect();
            process.exit(0);
        }
    } catch (err) {
        console.error('Seed error:', err);
        if (shouldDisconnect) process.exit(1);
        throw err;
    }
};

module.exports = { seedDatabase };

// Only run standalone if this script is executed directly
if (require.main === module) {
    (async () => {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/emerge_ai');
        console.log('Connected to MongoDB');
        await seedDatabase(true);
    })();
}
