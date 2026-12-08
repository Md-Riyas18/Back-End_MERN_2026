// task - 1


const course = [{ name: "JS", price: 5000 }, { name: "Node", price: 8000 }, { name: "React", price: 9000 }]

const filterarr = course.filter((filter) => {
    
    return filter.price > 3000;


}) 

console.log(filterarr);

const findarr = course.find((find) => {
    
    return find.price > 5000;

})

console.log(findarr);


// task - 2

 const cart = [
    { name: "Keyboard", price: 800, quantity: 2 },
    { name: "Mouse", price: 500, quantity: 0 },
    { name: "Headset", price: 1200, quantity: 1 }
];

const filtercart = cart.filter((filter2) => {
    
    return filter2.quantity > 0

})




const mapcart = filtercart.map((map1) => {
    
    return {
        name: map1.name,
        subtotal : map1.price * map1.quantity
    }

})




const reducecart = mapcart.reduce((sum,item) => {
    
    return sum + item.subtotal

}, 0)

console.log(mapcart.map((e)=>e.name));

console.log(`Total Bill ${reducecart}`);



// task - 3

const marks = [45, 60, 75];

const updatedMarks = marks.map((mark) => {
    return mark + 5;
});

updatedMarks.forEach((e) => {

    console.log(e);
            
})

console.log(updatedMarks);




