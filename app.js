// User percentage dega
let percentage = Number(prompt("Enter Percentage: "));

// Grade decide karne ka logic
if (percentage >= 90) {
    alert("Grade A+")
} else if (percentage >= 80) {
    alert("Grade A");
} else if (percentage >= 70) {
    alert("Grade B");
} else if (percentage >= 60) {
    alert("Grade C");
} else if (percentage >= 50) {
    alert("Grade D");
} else {
    alert("You are fail");
}