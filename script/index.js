 const menuIcon = document.getElementById
 ("menu-icon");
 const menu = document.getElementById("menu");

     menuIcon.addEventListener("cleck", () => {
     if (menu.className === "hidden") {
        menu.classList.remove("hidden");
     } else {
        menu.classList.add("hidden");
    }
 });
