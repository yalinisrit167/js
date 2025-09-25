
let mark = "98";  
mark = Number(mark);
let grade;

switch (true) {
    case (mark >= 90 && mark <= 100):
       console.log("A");
        break;
    case (mark >= 75 && mark < 90):
       console.log("B");
        break;
    case (mark >= 50 && mark < 75):
       console.log("C");
        break;
    case (mark < 50 && mark >= 0):
        console.log("Fail");
        break;
    default:
       console.log(grade = "Invalid marks"); 
}