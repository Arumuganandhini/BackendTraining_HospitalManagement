// models/appointment.js

class Appointment {
    constructor(id, patientId, doctorId, date, time, reason) {
        this.id = id;
        this.patientId = patientId;
        this.doctorId = doctorId;
        this.date = date;
        this.time = time;
        this.reason = reason;
    }
}

module.exports = Appointment;
