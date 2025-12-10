function clickMe() {
  console.log(prompt("what do you want to do?"));
}

document.querySelector("h1").innerHTML = "World";

document.querySelector("h1").style.color = "red";

document.querySelector("button").addEventListener("click", clickMe);

document.getElementById("btn-1").innerHTML = "get by id";
