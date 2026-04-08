
let button = document.querySelector("#light-dark-mode")
let currMode = "light";


button.addEventListener("click", (evt) => {
   
    if (currMode == "light") {
        currMode = "dark";

        document.querySelector("body").style.backgroundColor = "black";
        document.querySelector("light-dark-mode").style.backgroundColor = "black";
    } else {
        currMode = "light";
        document.querySelector("body").style.backgroundColor = "white";
        document.querySelector("light-dark-mode").style.backgroundColor = "white";
    }
  
})