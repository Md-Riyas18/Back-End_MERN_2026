// task = 1

var studentName = "Arun"

console.log(studentName);

let a = 50
  
    a+=25

    console.log(a);
    

const StringName = "JavaScript"

console.log(StringName);




// task = 2 

const checkScope = ()=>{

    if (true) {
        var first = 10
        let second = 20
        const third = 30

    }

    console.log(first)
    // console.log(second) 
    // console.log(third);
    
}
 checkScope ()



 // task = 3


let mark = 80
const showMarks=()=>{

    let marks = 95
    console.log(marks);

}

showMarks()
//  console.log(marks);




// task = 4


let marks = 60;
let status;

if (marks >= 50) {

    status = "Pass";

} else {

    status = "Fail";

}

console.log(status);
 
// task = 5



const checkAge=(age)=>{

if (age > 18) {
   console.log("Eligible");
   return
    
}

    console.log("Not Eligible");


}
checkAge(40)
checkAge(10)
