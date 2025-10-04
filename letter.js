const letter = document.getElementById("letter");
const myImg = document.getElementById("myImg");
const closeicon = document.getElementById("closeicon");
const lettercontent = document.getElementById("lettercontent");

myImg.style.display = "none";
closeicon.style.display = "none";
lettercontent.style.display = "none";

letter.addEventListener("click", event => {
    myImg.style.display = "block";
    closeicon.style.display = "block";
    lettercontent.style.display = "block";
});

closeicon.addEventListener("click", event => {
    closeicon.style.display = "none";
    myImg.style.display = "none";
    lettercontent.style.display = "none";
});