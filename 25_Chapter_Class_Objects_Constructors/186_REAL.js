class Student {
    static collegeName = "PW AT Batch";
    static mentorName = "prrammoddutta";


    constructor(name,score) {
        this.name = name;
        this.score = score;
    }
    static display() {
        console.log(this.name + " are part of the ", Student.collegeName + this.score)
    }
    nsf(){
        console.log(this.name);
    }
}
let Onkar = new Student("Onkar",80);
let miti_jha = new Student("miti_jha",91);
let sumu = new Student("sumu",87);
let padmini = new Student("padmini",99);
console.log(Student.collegeName);
console.log(Onkar.name , Onkar.score);
console.log(miti_jha.name , miti_jha.score);