console.log("Theme script loaded");

const themeButton = document.querySelector("#theme");
console.log(themeButton);

const root = document.documentElement;   

themeButton.addEventListener("click", () => {

  if (root.dataset.theme === "dark") 
    {
      console.log("Dark theme deactivated");
      root.dataset.theme = "light";
      themeButton.textContent = "Dark mode";
      localStorage.setItem("theme", "light");
    }
    else
    {
        
      console.log("Dark theme activated");
      root.dataset.theme = "dark";
      themeButton.textContent = "Light mode";
      localStorage.setItem("theme", "dark");
    }
});


// const savedTheme = localStorage.getItem("theme");
// if (savedTheme=="dark") 
// {
//   root.dataset.theme = savedTheme;
//   themeButton.textContent = savedTheme === "dark" ? "Light mode" : "Dark mode";
// }