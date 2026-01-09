let form=document.querySelector("form");
let inputs=document.querySelectorAll("input");

let maincon=document.querySelector("#main");

form.addEventListener("submit",function(formevent){
    formevent.preventDefault();

let main=document.createElement("div");
main.classList.add("card");

let imgbox=document.createElement("div");
imgbox.classList.add("imgbox");

let img=document.createElement("img");
img.setAttribute("src",inputs[0].value);

let nam=document.createElement("h1");
nam.textContent= inputs[1].value;
let profession=document.createElement("h3");
profession.textContent= inputs[2].value;
let about=document.createElement("p");
about.textContent= inputs[3].value;
imgbox.appendChild(img);
main.appendChild(imgbox);
main.appendChild(nam);
main.appendChild(profession);
main.appendChild(about);

maincon.appendChild(main);

inputs.forEach(function(input){
    if (input.type!="submit"){
    input.value="";
    }

});
});


