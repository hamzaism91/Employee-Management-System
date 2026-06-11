class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  describe() {
    return `Employee: ${this.name} Department: ${this.department}`;
  }
}

class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }
}

describe() {
    return `Manager: ${this.name} Department: ${this.department} Team Size: ${this.teamSize} members`;
  }
}

class Company {
  constructor() {
    this.employees = [];
  }
  addEmployee(employee) {
    this.employees.push(employee);
  }
  listEmployees() {
    this.employees.forEach(emp => {
      console.log(emp.describe());
    });
  }
}

const myCompany = new Company();
const emp1 = new Employee("Hamza Ismail", "Finance");
const emp2 = new Employee("Michael Jackson", "Engineering");
const mgr1 = new Manager("David Martinez", "Marketing", 10);
const mgr2 = new Manager("Alice Land", "IT", 12);

myCompany.addEmployee(emp1);
myCompany.addEmployee(emp2);
myCompany.addEmployee(mgr1);
myCompany.addEmployee(mgr2);

myCompany.listEmployees();
