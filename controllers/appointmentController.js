const appointments = require('../data/appointments.json');

exports.getAllAppointments = (req, res) => {
    res.json(appointments);
};

exports.getAppointmentById = (req, res) => {
    const appointment = appointments.find(a => a.id == req.params.id);
    if (appointment) res.json(appointment);
    else res.status(404).json({ message: 'Appointment not found' });
};

exports.addAppointment = (req, res) => {
    const newAppointment = req.body;
    appointments.push(newAppointment);
    res.status(201).json({ message: 'Appointment added successfully', data: newAppointment });
};

exports.updateAppointment = (req, res) => {
    const index = appointments.findIndex(a => a.id == req.params.id);
    if (index !== -1) {
        appointments[index] = { ...appointments[index], ...req.body };
        res.json({ message: 'Appointment updated successfully', data: appointments[index] });
    } else {
        res.status(404).json({ message: 'Appointment not found' });
    }
};

exports.deleteAppointment = (req, res) => {
    const index = appointments.findIndex(a => a.id == req.params.id);
    if (index !== -1) {
        const deleted = appointments.splice(index, 1);
        res.json({ message: 'Appointment deleted successfully', data: deleted[0] });
    } else {
        res.status(404).json({ message: 'Appointment not found' });
    }
};
