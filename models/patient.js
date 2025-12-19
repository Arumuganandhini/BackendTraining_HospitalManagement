// models/patient.js

class Patient {
    constructor(id, name, age, gender, phone, email, address) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.gender = gender;
        this.phone = phone;
        this.email = email;
        this.address = address;
    }
}

module.exports = Patient;
