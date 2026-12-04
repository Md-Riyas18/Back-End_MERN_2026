// // task - 1


// let arr = [10, 5, 2, 5, 8, 2, 15];

// let smallest = Infinity;
// let secondSmallest = Infinity;

// for (let i = 0; i < arr.length; i++) {

//     if (arr[i] < smallest) {
//         secondSmallest = smallest;
//         smallest = arr[i];
//     }

//     else if (arr[i] > smallest && arr[i] < secondSmallest) {
//         secondSmallest = arr[i];
//     }

// }

// if (secondSmallest === Infinity) {
//     console.log("Second smallest number not found");
// }
// else {
//     console.log(secondSmallest);
// }



// // task - 2

// let arr2 = [10, 15, 20, 7, 8, 9, 12, 3];

// let odd = [];

// for (let i = 0; i < arr2.length; i++) {

//     if (arr2[i] % 2 !== 0) {

//         odd[odd.length] = arr2[i];

//     }

// }

// console.log(odd);


// // task - 3

// let arr1 =[10,20,30]
//        let sum = 0
//        for(let a = 0 ; a < arr1.length ; a++){
//         sum = sum+arr1[a]
//        }
// console.log(sum);
       

// // task - 4

// let a1 = [10, 20, 30]
// let b1 = ""
// for (let i = 0; i < a1.length; i++ ){
//     b1 += a1[i] + " , "
// }
    
// console.log(b1);



// // task - 5

// let even = [1, 2, 3, 4, 5, 6]
// let b = ""
// for (a = 0; a < even.length; a++){
//     if (a%2==1) {
        
//         b += even[a] + " "
        
        
//     }
// }
// console.log(b);

// // task - 6

// let a3 = [5, 12, 8, 20, 10]
// let count = 0 
// for (b = 0; b < a.length; b++){
//     if (a3[b]>10) {
//         count++
        
//     }
    
// }
// console.log(count);



// task - 7

// let a = [2, 4, 6]
// let copy = []
// for (i = 0; i < a.length; i++){
//     let c = a[i] * 2
//     copy [i] = c
// }

// console.log(copy);

// task - 8

let rev = [10, 20, 30, 40]
let copy2 = []
for (let r = rev.length - 1; r >= 0; r--){
    copy2[copy2.length] = rev[r]
    
}
console.log(copy2);
