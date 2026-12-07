var txtLRN = document.getElementById("txtLRN");
var txtName = document.getElementById("txtName");
var txtSubject = document.getElementById("txtSubject");
var txtGrade = document.getElementById("txtGrade");
var btnSave = document.getElementById("btnSave");
var message = document.getElementById("message");
var tableBody = document.getElementById("tableBody");
var txtSearch = document.getElementById("txtSearch");
var recordCount = document.getElementById("recordCount");
var btnShowAll = document.getElementById("btnShowAll");

var grades = JSON.parse(localStorage.getItem("grades")) || [];
var selectedIndex = -1;

function showGrades() {
    tableBody.textContent = "";
    var keyword = txtSearch.value.trim().toLowerCase();
    var shown = 0;

    for (var i = 0; i < grades.length; i++) {
        var searchable = (grades[i].lrn + " " + grades[i].name + " " + grades[i].subject).toLowerCase();
        if (keyword !== "" && searchable.indexOf(keyword) === -1) {
            continue;
        }
        shown++;

        var row = tableBody.insertRow();
        row.insertCell().textContent = grades[i].lrn;
        row.insertCell().textContent = grades[i].name;
        row.insertCell().textContent = grades[i].subject;
        row.insertCell().textContent = grades[i].grade;

        var actionCell = row.insertCell();
        actionCell.appendChild(makeUpdateButton(i));
        actionCell.appendChild(makeDeleteButton(i));
    }

    if (shown === 0) {
        var emptyRow = tableBody.insertRow();
        var emptyCell = emptyRow.insertCell();
        emptyCell.colSpan = 5;
        if (grades.length === 0) {
            emptyCell.textContent = "No records yet.";
        } else {
            emptyCell.textContent = "No matching records found.";
        }
    }

    recordCount.textContent = "Showing " + shown + " of " + grades.length + " record(s).";
}

/* Update Section */
function makeUpdateButton(index) {
    var button = document.createElement("button");
    button.textContent = "Update";
    button.addEventListener("click", function () {
        loadForUpdate(index);
    });
    return button;
}

function loadForUpdate(index) {
    selectedIndex = index;
    txtLRN.value = grades[index].lrn;
    txtName.value = grades[index].name;
    txtSubject.value = grades[index].subject;
    txtGrade.value = grades[index].grade;
    btnSave.value = "Update";
    message.textContent = "Change the values, then click the Update button above the table.";
}

/* Delete Section */
function makeDeleteButton(index) {
    var button = document.createElement("button");
    button.textContent = "Delete";
    button.addEventListener("click", function () {
        deleteGrade(index);
    });
    return button;
}

function deleteGrade(index) {
    var sure = confirm("Delete the record of " + grades[index].name + "?");
    if (!sure) {
        return;
    }

    grades.splice(index, 1);

    if (selectedIndex === index) {
        selectedIndex = -1;
        btnSave.value = "Save";
        txtLRN.value = "";
        txtName.value = "";
        txtSubject.value = "";
        txtGrade.value = "";
    } else if (selectedIndex > index) {
        selectedIndex = selectedIndex - 1;
    }

    localStorage.setItem("grades", JSON.stringify(grades));
    message.textContent = "Deleted.";
    showGrades();
}

function checkInputs(lrn, grade) {
    if (!/^[0-9]{12}$/.test(lrn)) {
        return "LRN must be exactly 12 digits (numbers only).";
    }

    var gradeNumber = Number(grade);
    if (isNaN(gradeNumber) || gradeNumber < 0 || gradeNumber > 100) {
        return "Grade must be a number from 0 to 100.";
    }

    for (var i = 0; i < grades.length; i++) {
        if (grades[i].lrn === lrn && i !== selectedIndex) {
            return "This LRN already exists.";
        }
    }

    return "";
}

/* Save Section */
function saveGrade() {
    var lrn = txtLRN.value.trim();
    var name = txtName.value.trim();
    var subject = txtSubject.value.trim();
    var grade = txtGrade.value.trim();

    if (lrn === "" || name === "" || subject === "" || grade === "") {
        message.textContent = "Please fill in all the boxes.";
        return;
    }

    var problem = checkInputs(lrn, grade);
    if (problem !== "") {
        message.textContent = problem;
        return;
    }

    var record = { lrn: lrn, name: name, subject: subject, grade: grade };

    if (selectedIndex === -1) {
        grades.push(record);
        message.textContent = "Saved.";
    } else {
        grades[selectedIndex] = record;
        message.textContent = "Updated.";
        selectedIndex = -1;
        btnSave.value = "Save";
    }

    localStorage.setItem("grades", JSON.stringify(grades));
    txtLRN.value = "";
    txtName.value = "";
    txtSubject.value = "";
    txtGrade.value = "";
    showGrades();
}

txtLRN.addEventListener("input", function () {
    txtLRN.value = txtLRN.value.replace(/[^0-9]/g, "");
});

btnSave.addEventListener("click", saveGrade);
txtSearch.addEventListener("input", showGrades);

btnShowAll.addEventListener("click", function () {
    txtSearch.value = "";
    message.textContent = "Showing all records.";
    showGrades();
});

showGrades();