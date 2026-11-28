// Error 1 (grade.html, Line 9): Missing 'return' in onsubmit="return checkMark()" so form submission wasn't stopped.
// Error 2 (grade.html, Line 17): Wrong function casing 'showtable()' instead of 'showTable()'.
// Error 3 (grade.html, Line 19): Wrong JS filename 'grades.js' instead of 'grade.js'.
// Error 4 (grade.js, Line 5): Used assignment '=' instead of comparison '===' in 'if (name === "")'.
// Error 5 (grade.js, Line 9): Wrong casing 'isNan()' instead of 'isNaN()' (and added empty check for mark).
// Error 6 (grade.js, Line 14): Used '&&' instead of '||' in 'if (mark < 0 || mark > 100)'.
// Error 7 (grade.js, Line 28): Wrong casing 'getElementByID' instead of 'getElementById'.
// Error 8 (grade.js, Line 30): Wrong spelling 'style.colour' instead of 'style.color'.
// Error 9 (grade.js, Line 31): 'return true;' caused page reload and cleared the result; changed to 'return false;'.
// Error 10 (grade.js, Line 38): Loop started at 'i = 1' instead of 'i = 0', skipping grade 'A'.
// Error 11 (grade.js, Line 42): Wrong casing '.innerHtml' instead of '.innerHTML'.

function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let mark = document.forms["gradeForm"]["mark"].value.trim();

    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }
    if (mark === "" || isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }
    mark = parseInt(mark);
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    let grade;
    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }

    document.getElementById("result").innerHTML = 
        name + " got grade " + grade;
    document.getElementById("result").style.color = "green";
    return false;
}

function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table border='1'>";
    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }
    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}
