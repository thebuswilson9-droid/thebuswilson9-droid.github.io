console.log("Theme script loaded");

const themeButton = document.querySelector("#theme");
console.log(themeButton);

const root = document.documentElement;   

themeButton.addEventListener("click", () => {

  if (root.dataset.theme === "dark") 
    {
        console.log("Dark theme activated");
        root.dataset.theme = "light";
    }
    else
    {
        console.log("Dark theme deactivated");
        root.dataset.theme = "dark";
        
    }

});