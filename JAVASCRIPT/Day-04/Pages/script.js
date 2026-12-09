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