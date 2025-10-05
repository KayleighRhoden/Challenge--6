// cc_6.js 
// Step 2: Base class employee
class Employee {
    constructor(name,department){
        this.name = name;
        this.department = department;
    }


describe() {
    return `${this.name} works in the ${this.department}depatment.`;
}
}

// Step 3: Subclass Manager extends Employee
class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    
}
describe() {
    return `${this.name} works in the ${this.department} department and manages a team of ${this.teamSize}.`
}
}

//Step 5: Company Class
class Company {
  constructor(name) {
    this.name = name;
    this.employees = [];
  }

  addEmployee(employee) {
    if (!(employee instanceof Employee)) {
      throw new Error("Must add an Employee or Manager");
    }
    this.employees.push(employee);
  }
  addEmployee(employee) {
    if (!(employee instanceof Employee)) {
      throw new Error("Must add an Employee or Manager");
    }
    this.employees.push(employee);
  }


  listEmployees(targetElementId) {
    const lines = this.employees.map((e, i) => `${i + 1}. ${e.describe()}`);
    
  
    console.log(`=== ${this.name} Employee Roster ===`);
    lines.forEach(line => console.log(line));

    
    if (targetElementId) {
      const el = document.getElementById(targetElementId);
      if (el) el.textContent = lines.join("\n");
    }
  }
}

// Step 4 and 6: Sample Usage
const company = new Company("Pinnacle Strategies");

const emp1 = new Employee("Tommy Lee", "Finance");
const emp2 = new Employee("Myles Bright", "Operations");
const emp3 = new Employee("Lena Rhode", "Marketing");

const mgr1 = new Manager("Priya Mae","Engineering", 8);
const mgr2 = new Manager("William Jones", "Customer Success", 12);

company.addEmployee(emp1);
company.addEmployee(emp2);
company.addEmployee(emp3);
company.addEmployee(mgr1);
company.addEmployee(mgr2);

company.listEmployees();

document.getElementById("listBtn").addEventListener("click", () => {
  company.listEmployees("output");
});