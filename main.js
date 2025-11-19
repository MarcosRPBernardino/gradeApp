function generateInputs(){
    var count = Number(document.getElementById("subjectCount").value);
    var container = document.getElementById("subjectsArea");
    var output = document.getElementById("output");

    container.innerHTML = "";
    output.innerHTML = "";

    if (isNaN(count) || count <= 0) {
        output.innerHTML = "<p>Please enter a valid number of subjects.</p>";
        document.getElementById("calculateBtn").style.display = "none";
        return;
    }

    for (let i = 1; i <= count; i++) {
        container.innerHTML += "<label>Enter mark for subject " + i + ":</label><br/>" + "<input type='number' class='marks' min= '0'  max= '100'><br/><br/>";
    }
    document.getElementById("calculateBtn").style.display = "inline-block";
}

function calculate(){
    var marks = document.getElementsByClassName("marks");
    var output = document.getElementById("output");
    var total = 0;
    var resultHTML = "";

    if (marks.length === 0) {
        output.innerHTML = "<p>Please generate the subjects first.</p>"
        return;
    }

    for (let i = 0; i < marks.length; i++) {
        var rawValue = marks[i].value;

        if (rawValue.trim()=== ""){
            output.innerHTML = "<p>Please enter valid marks between 0 and 100 for all subjects</p>"
            return;
        }

        var value = Number(rawValue);

        if (isNaN(value) || value<0 || value>100) {
            output.innerHTML = "<p>Please enter valid marks between 0 and 100 for all subjects</p>"
            return;
        }
        total += value;

        var grade = getGrade(value);

        resultHTML += "<strong><p>Subject "+ (i + 1) + ": Mark "+ value + " | Grade: "+ grade + "</p></strong>";
    }
    var average = total / marks.length;

    resultHTML += "<strong><h3>Average mark: "+ average.toFixed(2) + "</h3></strong>";
    resultHTML += "<strong><p>Overall grade: "+ getGrade(average) + "</p></strong>";

    output.innerHTML = resultHTML;
}

function getGrade(mark) {
    if (mark >= 90) {
        return "A";
    }
    else if(mark >= 80){
        return "B";
    }
    else if(mark >= 70){
        return "C";
    }
    else if(mark >= 60){
        return "D";
    }
    else if(mark >= 50){
        return "E";
    }
    else{
        return "F";
    }
}