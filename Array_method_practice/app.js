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


const grid = document.getElementById("employeesGrid");
const info = document.getElementById("filterInfo");

/* Active button highlight */
function setActiveButton(btn) {
    const buttons = document.querySelectorAll(".filter-button");
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
}

function output(title, subtitle, extra) {
    let html = ''
     html+= `
        <div style="
            background:#111827;
            color:white;
            padding:30px;
            border-radius:6px;
            text-align:center;
        ">
            <h2 style="margin-bottom:15px;">${title}</h2>
            <p style="font-size:18px; margin-bottom:10px;">
                ${subtitle}
            </p>
            <p style="font-size:14px; color:#cbd5e1;">
                ${extra}
            </p>
        </div>
    `;
    info.innerHTML = html
}


//Q1
function question1() {
    const departments = employees.map(emp => emp.department);
    const result = departments.includes("Marketing");

    info.innerHTML = "Showing: Q1: includes() - Marketing department exists: " + result;

    output(
        "Q1: includes()",
        "Does 'Marketing' department exist? " + result,
        "Departments list: " + departments.join(", ")
    );
}

//Q2
function question2() {
    const names = employees.map(emp => emp.name);
    const index = names.indexOf("David Kim");

    info.innerHTML = "Showing: Q2: indexOf() - Find David Kim";

    output(
        "Q2: indexOf()",
        "David Kim is at index : " + index,
        "Names list: " + names.join(", ")
    );
}

//Q3
function question3() {
    const result = employees.find(emp => emp.department === "Marketing");

    info.innerHTML = "Showing: Q3: find() - First Marketing employee";

    output(
        "Q3: find()",
        "First Marketing employee: " + result.name,
        "Department: " + result.department
    );
}

//Q4
function question4() {
    const index = employees.findIndex(emp => emp.id === 104);

    info.innerHTML = "Showing: Q4: findIndex() - Find ID 104";

    output(
        "Q4: findIndex()",
        "Index of employee with ID 104: " + index,
        ""
    );
}

//Q5
function question5() {
    const result = employees.some(emp => emp.yearsExperience > 7);

    info.innerHTML = "Showing: Q5: some() - Any > 7 years exp?";

    output(
        "Q5: some()",
        "Any employee with more than 7 years experience? " + result,
        ""
    );
}

//Q6
function question6() {
    const engineers = employees.filter(emp => emp.department === "Engineering");
    const result = engineers.every(emp => emp.remote === true);

    info.innerHTML = "Showing: Q6: every() - All Engineering remote?";

    output(
        "Q6: every()",
        "Are all Engineering employees remote? " + result,
        ""
    );
}

//Q7
function question7() {
    const result = employees.filter(emp => emp.remote && emp.salary > 80000);

    info.innerHTML = "Showing: Q7: filter() - Remote & > $80k";

    output(
        "Q7: filter()",
        "Employees who are remote and earn > $80k: " + result.length,
        ""
    );
}

//Q8
function question8() {
    const result = employees.map(emp => emp.name + " - " + emp.name.toLowerCase().replace(" ", ".") + "@company.com");

    info.innerHTML = "Showing: Q8: map() - Name & Email only";

    output(
        "Q8: map()",
        "Mapped Name & Email List",
        result.join(" | ")
    );
}

//Q9
function question9() {
    const departments = employees.map(emp => emp.department);

    const unique = departments.filter(function(dept, index) {
        return departments.indexOf(dept) === index;
    });

    const result = unique.join(", ");

    info.innerHTML = "Showing: Q9: join() - Unique departments";

    output(
        "Q9: join()",
        "Unique Departments: " + result,
        ""
    );
}

//Q10
function question10() {
    const newHire = [
        { id: 106, name: "James Lee", department: "Engineering", salary: 88000, yearsExperience: 3, remote: true }
    ];

    const updated = employees.concat(newHire);

    info.innerHTML = "Showing: Q10: concat() - Add new hires";

    output(
        "Q10: concat()",
        "Total employees after adding new hire: " + updated.length,
        ""
    );
}
