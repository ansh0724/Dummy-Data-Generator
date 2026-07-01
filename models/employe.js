const employee=[{
    name: "John Doe",
    language: "Python",
    city: "Patna",
    salary: 60000
},{
    name: "Jane Smith",
    language: "JavaScript",
    city: "Bangalore",
    salary: 75000
},{
    name: "Michael Johnson",
    language: "Java",
    city: "Chennai",
    salary: 80000
},{
    name: "Emily Davis",
    language: "C++",
    city: "Hyderabad",
    salary: 70000
},{
    name: "David Wilson",
    language: "GOLANG",
    city: "Delhi",
    salary: 65000
},
{
    name: "Sarah Thompson",
    language: "Ruby",
    city: "Mumbai",
    salary: 72000
},{
    name: "Daniel Anderson",
    language: "JavaScript",
    city: "Pune",
    salary: 78000
},{
    name: "Olivia Martinez",
    language: "PHP",
    city: "Kolkata",
    salary: 75000
},{
    name: "James Brown",
    language: "Rust",
    city: "Chennai",
    salary: 80000
}]

const usedIndices = new Set();

function getRandomEmployee() {
    if(usedIndices.size === employee.length) {
        console.log("All employees have been used.");
        return null;
    }
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * employee.length);
    } while (usedIndices.has(randomIndex));
    usedIndices.add(randomIndex);
    return employee[randomIndex];
}

module.exports = { getRandomEmployee };