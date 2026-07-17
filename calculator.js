let button = document.querySelectorAll(".button");
let screen = document.querySelector(".Screen");
let clear = document.getElementById("AC");
let equal = document.getElementById("equal");
let total = "";
button.forEach((butt) => {
    butt.addEventListener('click',()=>{
        total += butt.textContent;
        screen.textContent = total;
        console.log(total);
    });
});

clear.addEventListener('click',()=>{
    total = "0";
    screen.textContent = total;
});

equal.addEventListener('click',()=>{
    screen.textContent = eval(total);
    total = eval(total);
});