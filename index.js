function sum(...numbers){
    let result = 0;
    for(let number of numbers){
        result += number;
    }
    return result;
}
let total = sum(10,50,3250,3);

console.log(`Your total is RS.${total}`);
//alert(`Your total is RS.${total}`);
document.getElementById("result").innerHTML = `Your total is RS.${total}`;

function getAverage(...numbers){
    let result = 0;
    for(let number of numbers){
        result += number;
    }
    return result / numbers.length;
}
let average = getAverage(25,4,32);
document.getElementById("result2").innerHTML = `<br>Your average is RS.${average}`;