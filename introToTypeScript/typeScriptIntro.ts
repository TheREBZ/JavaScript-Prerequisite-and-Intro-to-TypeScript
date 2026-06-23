// ========== Basic Types ==========
let studentName: string = "Tunde";
let studentAge: number = 21;
let isEnrolled: boolean = true;

// Fixed Declaration
let courseName: string = "Frontend Development";

// ========== Typed Functions =========
//Parameter and return types added to addNumbers
function addNumbers(a: number, b: number): number { 
    return a + b; 
  }
  
  //Parameter and return types added to isAdult
  function isAdult(age: number): boolean { 
    return age >= 18; 
  }
  
  //New fully typed getArea function
  function getArea(width: number, height: number): number {
    return width * height;
  }
  // Verification Logs
  console.log(addNumbers(10, 5));
  console.log(isAdult(20));
  console.log(getArea(8, 5));

//   ========= Objects and Interfaces ==========
//Defining the Student Interface
interface Student {
    id: number;
    name: string;
    age: number;
    course: string;
    isActive: boolean;
  }
  
  //Create Two Student Objects
  const student1: Student = {
    id: 101,
    name: "Amaka",
    age: 22,
    course: "Frontend Development",
    isActive: true
  };
  
  const student2: Student = {
    id: 102,
    name: "Tunde",
    age: 21,
    course: "Backend Development",
    isActive: false
  };
  
  //Define the Instructor Interface
  interface Instructor {
    name: string;
    cohort: number;
    subjects: string[];
  }
  
  //Write the introduceInstructor Function
  function introduceInstructor(instructor: Instructor): string {
    // Use .join(', ') to turn the array of subjects into a clean, readable string
    return `${instructor.name} teaches Cohort ${instructor.cohort} and covers: ${instructor.subjects.join(", ")}`;
  }
  
  
  //Verification Logs
  const sampleInstructor: Instructor = {
    name: "Stanley",
    cohort: 8,
    subjects: ["HTML", "CSS", "JavaScript"]
  };
  
  console.log(introduceInstructor(sampleInstructor));

//========== Arrays and Union Types ==========
//Array Type Added
let names: string[] = ["Ada", "Bola", "Chidi"];
let scores: number[] = [78, 90, 55, 88];

//Function formatId using a Union Type (string | number)
function formatId(id: string | number): string {
  return id.toString();
}
//Verification Logs
console.log(formatId(42));
console.log(formatId("abc"));

  