class Student {
    #aadhar;
    constructor(roll, name, course) {
        this.roll = roll;
        this.name = name;
        this.course = course;
       
    }
    getAadhar() {
        return this.#aadhar;
    }
    setAadhar(num) {
        this.#aadhar = num;
    }
}
let s=new Student(1, "John", "BSc");
s.setAadhar("1234-5678-9012");
console.log(s.getAadhar()); 