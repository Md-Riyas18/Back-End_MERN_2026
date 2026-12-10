// task - 1

const a = () => {
    
    let count = 1

    const b = () => {
        
        return count++
    }
        return b

}

const c = a()
console.log(c());
console.log(c());
console.log(c());
console.log(c());
console.log(c());
console.log(c());

// task - 2

const greetUser = (username, callback) => {
    callback(username);
};

const welcomeMessage = (name) => {
    console.log(`Hello ${name}, Welcome to JavaScript!`);
};

greetUser("Mukund", welcomeMessage);



// task - 3

// const family = (sudhakar,wife, nathiya) => {
//         nathiya(sudhakar,wife)
// }

// const developer = (name,name2) => {
    
//     console.log(`Sudhakar is a ${name}`);
//     console.log(`Sudhakar wife is a ${name2}`);
    
    
// }

// family("Chef","Nathiyaaa",developer)



// task - 3

const num = (t) => {
    
    return new Promise((resolve,reject) => {
        
        if (t%2==0) {
          resolve(`Even No:${t}`)  
        }
        else {
            reject(`Odd No:${t}`)
        }

    })
}

num(10)

    .then((even) => {
    console.log(even);
    
    }).catch((odd)=> {
    console.log(odd);
    
})