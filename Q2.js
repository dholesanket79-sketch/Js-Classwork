class Emp {
    constructor(name, id, salary) {
        this.name = name;
        this.id = id;
        this.salary = salary;
    }

    displayInfo() {
        console.log(ID: ${this.id} | Name: ${this.name} | Salary: ${this.salary});
    }
}
const emp1 = new Emp("SMARTY", 169, 500000);
emp1.displayInfo();