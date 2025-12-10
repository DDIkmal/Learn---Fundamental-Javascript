const colorBox = document.getElementById("color-box");
const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const color = button.getAttribute("data-color");
    console.log(color);
    colorBox.style.backgroundColor = color;
  });
});
