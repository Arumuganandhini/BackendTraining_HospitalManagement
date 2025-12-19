// models/doctor.js

class Doctor {
    constructor(id, name, specialization, phone, email) {
        this.id = id;
        this.name = name;
        this.specialization = specialization;
        this.phone = phone;
        this.email = email;
    }
}

module.exports = Doctor;
