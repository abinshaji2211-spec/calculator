
function calculateGrade() {

    const subject1 = parseFloat(prompt("Enter marks for Subject 1 (e.g., 85.5):"));
    const subject2 = parseFloat(prompt("Enter marks for Subject 2:"));
    const subject3 = parseFloat(prompt("Enter marks for Subject 3:"));
    const subject4 = parseFloat(prompt("Enter marks for Subject 4:"));
    const subject5 = parseFloat(prompt("Enter marks for Subject 5:"));


    if (isNaN(subject1) || isNaN(subject2) || isNaN(subject3) || isNaN(subject4) || isNaN(subject5)) {
        alert("Invalid input! Please enter a valid number for all five subjects.");
        return; 
    }

    const totalMarks = subject1 + subject2 + subject3 + subject4 + subject5;

    
    const numberOfSubjects = 5;
    const averageMarks = totalMarks / numberOfSubjects;

    
    const averageDisplay = averageMarks.toFixed(2); 

    let grade;

    if (averageMarks >= 90) {
        grade = "A+ (Excellent)";
    } else if (averageMarks >= 80) {
     
        grade = "A (Very Good)";
    } else if (averageMarks >= 70) {
      
        grade = "B (Good)";
    } else if (averageMarks >= 60) {
  
        grade = "C (Fair)";
    } else if (averageMarks >= 50) {
     
        grade = "D (Pass)";
    } else {
    
        grade = "F (Fail)";
    }

   
    const resultMessage = 
        `--- Grade Calculation Results ---
        
        Total Marks: ${totalMarks}
        Average Marks: ${averageDisplay}
        
        Your Grade: ${grade}`;

    alert(resultMessage);
}

