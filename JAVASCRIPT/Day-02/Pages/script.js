let arr = [10, 5, 2, 5, 8, 2, 15];

let smallest = Infinity;
let secondSmallest = Infinity;

for (let i = 0; i < arr.length; i++) {

    if (arr[i] < smallest) {
        secondSmallest = smallest;
        smallest = arr[i];
    }

    else if (arr[i] > smallest && arr[i] < secondSmallest) {
        secondSmallest = arr[i];
    }

}

if (secondSmallest === Infinity) {
    console.log("Second smallest number not found");
}
else {
    console.log(secondSmallest);
}



// task - 2

let arr2 = [10, 15, 20, 7, 8, 9, 12, 3];

let odd = [];

for (let i = 0; i < arr2.length; i++) {

    if (arr2[i] % 2 !== 0) {

        odd[odd.length] = arr2[i];

    }

}

console.log(odd);


// task - 3

let arr1 =[10,20,30]
       let sum = 0
       for(let a = 0 ; a < arr1.length ; a++){
        sum = sum+arr1[a]
       }
       console.log(sum);