let container = document.querySelector(".container");
const color = ["red", "blue", "green", "yellow", "purple", "orange"];

container.addEventListener("click", (e) => {
  let shapeInput = document.querySelector("#shape");
  let askedshape = shapeInput.value;

  const randomIndex = Math.floor(Math.random() * color.length);

  let shape = document.createElement("div");
  shape.classList.add(askedshape);
  shape.style.backgroundColor = color[randomIndex];

  shape.style.left = e.clientX - 50 + "px";
  shape.style.top = e.clientY - 50 + "px";

  container.appendChild(shape);
});