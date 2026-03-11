// Busca funcional

const searchInput = document.querySelector(".search input");
const cards = document.querySelectorAll(".card");

searchInput.addEventListener("input", () => {

const value = searchInput.value.toLowerCase();

cards.forEach(card => {

const title = card.querySelector("h6")?.textContent.toLowerCase();
const artist = card.querySelector("p")?.textContent.toLowerCase();

if((title && title.includes(value)) || (artist && artist.includes(value))){
card.style.display="block";
}else{
card.style.display="none";
}

});

});

// Scroll horizontal

const rows = document.querySelectorAll(".scroll-row");

rows.forEach(row=>{
row.addEventListener("wheel",(e)=>{
e.preventDefault();
row.scrollLeft += e.deltaY;
});
});

// Play fake

const plays = document.querySelectorAll(".play-btn");

plays.forEach(btn=>{
btn.addEventListener("click",()=>{
alert("Reprodução iniciada (simulação acadêmica)");
});
});