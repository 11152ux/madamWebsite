function changeorange() {
    document,body,style,backroundColr = "orange"
}
let name = prompt("Welcome what`s your name 🙂")
alert("Hello " + name + ", Wecome to my webpage ☺")

function slideToggle() {
  let menu = document.getElementById("menu");

  if (menu.style.display === "flex") {
    menu.style.display = "none";
  } else {
    menu.style.display = "flex";
  }
}
