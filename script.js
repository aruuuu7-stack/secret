let selectedFood = "";

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {

const x = Math.random() * (window.innerWidth - 120);
const y = Math.random() * (window.innerHeight - 80);

noBtn.style.position = "fixed";
noBtn.style.left = x + "px";
noBtn.style.top = y + "px";

});

function showPage(page){

document
.querySelectorAll(".card")
.forEach(card => card.classList.remove("active"));

document
.getElementById("page"+page)
.classList.add("active");

}

function selectFood(element){

document
.querySelectorAll(".food")
.forEach(food => food.classList.remove("selected"));

element.classList.add("selected");

selectedFood = element.innerText;

}

function finishDate(){

const date = document.getElementById("date").value;
const time = document.getElementById("time").value;

showPage(5);

document.getElementById("result").innerHTML =
`
📅 Дата: ${date}<br><br>
🕒 Время: ${time}<br><br>
🍴 Еда: ${selectedFood}
`;

startHearts();

}

function startHearts(){

setInterval(()=>{

const heart = document.createElement("div");

heart.className = "heart";
heart.innerHTML = "❤️";

heart.style.left = Math.random()*100+"vw";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},5000);

},250);

}