let inp = document.querySelector("#textInp");
let count = document.querySelector("#charCount");

inp.addEventListener("input" , () =>{
    count.textContent = inp.value.length;
});
