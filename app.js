
// Student Records
const students = [
    { name: "Ana Reyes", course: "BSIT", grade: 92 },
    { name: "Ben Cruz", course: "BSIT", grade: 74 },
    { name: "Carla Lim", course: "BSED", grade: 88 },
    { name: "Dino Batucan", course: "BSIT", grade: 85 },
    { name: "Ella Santos", course: "BSED", grade: 90 }
];

// Generate Multiplication Table
document.getElementById("generateBtn").addEventListener("click", function() {
    const number = Number(document.getElementById("numberInput").value);
    const tableEl = document.getElementById("table");

    if (document.getElementById("numberInput").value === "") {
        tableEl.textContent = "Please enter a number.";
        return;
    }

    let html = `<h3>Multiplication Table for ${number}</h3>`;
    html += "<table>";
    
    // Nested loop
    for (let row = 1; row <= 10; row++) {
        html += "<tr>";
        
        for (let col = 1; col <= 1; col++) {
            html += `<td>${number} x ${row} = ${number * row}</td>`;
        }

        html += "</tr>";
    }

    html += "</table>";
    tableEl.innerHTML = html;
});

// Display Student Records using for loop
const studentsEl = document.getElementById("students");

let studentHTML = "<ul>";

for (let i = 0; i < students.length; i++) {
    studentHTML += `<li>${students[i].name} - ${students[i].course} - Grade: ${students[i].grade}</li>`;
}

studentHTML += "</ul>";
studentsEl.innerHTML = studentHTML;


// While Loop Example
let balance = 1000;
let months = 0;

while (balance > 0) {
    balance -= 250;
    months++;
}

// Do...While Loop Example
let attempt = 0;

do {
    attempt++;
} while (attempt < 3);

// Display Loop Examples
const loopExamples = document.getElementById("loopExamples");

loopExamples.innerHTML = `
    <h3>While Loop</h3>
    <p>Balance cleared in ${months} months.</p>

    <h3>Do...While Loop</h3>
    <p>Number of attempts: ${attempt}</p>
`;

// Debugging Exercise: Correct Infinite Loop

let count = 1;

while (count <= 5) {
    console.log(count);
    count++;
}

// Debugging Exercise: Off-by-One Error

const numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
