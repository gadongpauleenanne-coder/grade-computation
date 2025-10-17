
function compute(){
    let attendance = Number(document.getElementById("attendance").value);
    let quiz = Number(document.getElementById("quiz").value);
    let exam = Number(document.getElementById("exam").value);
    let result = document.getElementById("result");

    if (isNaN(attendance) || isNaN(quiz) || isNaN(exam)){
        alert("Please enter numbers");
        return;
        }

    let grade = (attendance*0.25) + (quiz*0.25) + (exam*0.5);
    let message;

    if (grade>= 75){
        message = "Congratulations! You've passed!."
        result.style.color = "green";
    }
    else{
        message = "Sorry, you failed. Better luck next time."
        result.style.color = "red";
    }

    result.textContent = "Final Grade: " + grade.toFixed(2) +"% -" + message;

}



    
