const patients = require('../data/patients.json');

exports.getAllPatients = (req, res) => {
    res.json(patients);
};

exports.getPatientById = (req, res) => {
    const patient = patients.find(p => p.id == req.params.id);
    if (patient) res.json(patient);
    else res.status(404).json({ message: 'Patient not found' });
};

exports.addPatient = (req, res) => {
    const newPatient = req.body;
    patients.push(newPatient);
    res.status(201).json({ message: 'Patient added', data: newPatient });
};

exports.updatePatient = (req, res) => {
    const index = patients.findIndex(p => p.id == req.params.id);
    if (index !== -1) {
        patients[index] = { ...patients[index], ...req.body };
        res.json({ message: 'Patient updated', data: patients[index] });
    } else {
        res.status(404).json({ message: 'Patient not found' });
    }
};

exports.deletePatient = (req, res) => {
    const index = patients.findIndex(p => p.id == req.params.id);
    if (index !== -1) {
        const deleted = patients.splice(index, 1);
        res.json({ message: 'Patient deleted', data: deleted[0] });
    } else {
        res.status(404).json({ message: 'Patient not found' });
    }
};
