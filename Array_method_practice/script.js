const employees = [
  {
    id: 101,
    name: "Sarah Johnson",
    department: "Engineering",
    position: "Senior Developer",
    primarySkill: "JavaScript",
    salary: 95000,
    yearsOfExperience: 6,
    isRemote: true,
    email: "sarah.johnson@company.com"
  },
  {
    id: 102,
    name: "Michael Chen",
    department: "Engineering",
    position: "Junior Developer",
    primarySkill: "Python",
    salary: 65000,
    yearsOfExperience: 2,
    isRemote: false,
    email: "michael.chen@company.com"
  },
  {
    id: 103,
    name: "Emily Rodriguez",
    department: "Marketing",
    position: "Marketing Manager",
    primarySkill: "SEO",
    salary: 78000,
    yearsOfExperience: 5,
    isRemote: true,
    email: "emily.rodriguez@company.com"
  },
  {
    id: 104,
    name: "David Kim",
    department: "Engineering",
    position: "DevOps Engineer",
    primarySkill: "Docker",
    salary: 92000,
    yearsOfExperience: 7,
    isRemote: true,
    email: "david.kim@company.com"
  },
  {
    id: 105,
    name: "Lisa Anderson",
    department: "Sales",
    position: "Sales Representative",
    primarySkill: "Negotiation",
    salary: 72000,
    yearsOfExperience: 4,
    isRemote: false,
    email: "lisa.anderson@company.com"
  },
  {
    id: 106,
    name: "James Wilson",
    department: "Engineering",
    position: "Senior Developer",
    primarySkill: "Java",
    salary: 98000,
    yearsOfExperience: 8,
    isRemote: true,
    email: "james.wilson@company.com"
  },
  {
    id: 107,
    name: "Rachel Green",
    department: "Engineering",
    position: "Frontend Developer",
    primarySkill: "JavaScript",
    salary: 88000,
    yearsOfExperience: 5,
    isRemote: true,
    email: "rachel.green@company.com"
  }
];

// Q1  includes(): Create an array of all department names from the employees 
/* const department = employees.map(emp => emp.department);
console.log(department.includes("Marketing")); */

// Q2 indexOf(): Create an array of all employee names.
/* const names = employees.map(emp => emp.name);
console.log(names.indexOf("David Kim"));  */

//Q3 find(): Find the first employee who works in the "Marketing" department. 
//console.log(employees.find(emp => emp.department === "Marketing"));

// Q4 findIndex(): Find the index of the employee with id 104 in the employees array. 
//console.log(employees.findIndex(emp => emp.id === 104));

// Q5 some(): Check if at least one employee has more than 7 years of experience
//console.log(employees.some(emp => emp.yearsOfExperience > 7));

// Q6 every(): First, filter all employees who work in the Engineering department. 
//const engineering = employees.filter(emp => emp.department === "Engineering");
//console.log(engineering.every(emp => emp.isRemote));

// Q7 filter(): Get all employees who are remote workers AND earn more than $80,000.
//console.log(employees.filter(emp => emp.isRemote && emp.salary > 80000));

// Q8 map(): Create a new array that contains objects with only the name and email 
//console.log(employees.map(emp => ({name:emp.name, email:emp.email})));

//Q9 join(): Create an array of all unique departments (no duplicates). 
//const departments = employees.map(emp => emp.department).filter((dept,index,arr)=> arr.indexOf(dept)===index).join(",");
//console.log(departments)

// Q10: Combine the employees array with the following new hires 
/* const newHires = [
    {
id: 108,
name: "Anna Taylor", 
department: "HR", 
position: "HR Specialist", 
primarySkill: "Recruitment", 
salary: 68000, 
yearsofExperience:3, 
isRemote: false, 
email: "anna.taylor@company.com",
 },
 {
    id: 109, 
name: "Tom Brooks", 
department: "Engineering", 
position: "Backend Developer", 
primarySkill: "Node.js", 
salary: 85000, 
yearsofExperience: 4, 
isRemote: true, 
email: "tom.brooks@company.com"
 }
]; */
//console.log(employees.concat(newHires));

//Q11 multi-method
//console.log(employees.filter(emp => emp.primarySkill === "JavaScript").map(emp => emp.name).join(","));

//Q12 multi-method
//const remoteEmp = employees.filter(emp => emp.isRemote);
//console.log(remoteEmp.every(emp => emp.yearsOfExperience > 4));

//Q13 multi-method
//const uniqueSkill = employees.map(emp => emp.primarySkill).filter((skill,index,arr) => arr.indexOf(skill)===index);
//console.log(uniqueSkill)

//Q14 multi-method with loop
//const engEmp = employees.filter(emp => emp.department === "Engineering");
/* let totalSalary = 0;
for(let i = 0; i < engEmp.length;i++){
    totalSalary += engEmp[i].salary;
}
console.log(engEmp)*/

