const container =
document.getElementById("readersContainer");

const player =
document.getElementById("player");

function showReaders(list){

container.innerHTML="";

list.forEach(reader=>{

container.innerHTML += `

<div class="card">

<h3>${reader.name}</h3>

<p>${reader.surah}</p>

<button onclick="
playAudio('${reader.audio}')
">

تشغيل

</button>

<button onclick="
addFavorite(${reader.id})
">

⭐ مفضلة

</button>

</div>

`;

});

}

showReaders(readers);

function playAudio(url){

player.src=url;

player.play();

}

const search =
document.getElementById("search");

search.addEventListener("keyup",()=>{

let value =
search.value.toLowerCase();

let result =
readers.filter(r=>

r.name.toLowerCase()
.includes(value)

||

r.surah.toLowerCase()
.includes(value)

);

showReaders(result);

});
function addFavorite(id){

let favorites =

JSON.parse(
localStorage.getItem("favorites")
)

||

[];

if(!favorites.includes(id)){

favorites.push(id);

localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);

alert("تمت الإضافة للمفضلة");

}

}
function darkMode(){

document.body.classList.toggle("dark");

}