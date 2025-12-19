const doctors = require('../data/doctors.json');

exports.getAllDoctors = (req, res) => {
    res.json(doctors);
};

exports.getDoctorById = (req, res) => {
    const doctor = doctors.find(d => d.id == req.params.id);
    if (doctor) res.json(doctor);
    else res.status(404).json({ message: 'Doctor not found' });
};

exports.addDoctor = (req, res) => {
    const newDoctor = req.body;
    doctors.push(newDoctor);
    res.status(201).json({ message: 'Doctor added successfully', data: newDoctor });
};

exports.updateDoctor = (req, res) => {
    const index = doctors.findIndex(d => d.id == req.params.id);
    if (index !== -1) {
        doctors[index] = { ...doctors[index], ...req.body };
        res.json({ message: 'Doctor updated successfully', data: doctors[index] });
    } else {
        res.status(404).json({ message: 'Doctor not found' });
    }
};

exports.deleteDoctor = (req, res) => {
    const index = doctors.findIndex(d => d.id == req.params.id);
    if (index !== -1) {
        const deleted = doctors.splice(index, 1);
        res.json({ message: 'Doctor deleted successfully', data: deleted[0] });
    } else {
        res.status(404).json({ message: 'Doctor not found' });
    }
};
