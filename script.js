const searchBtn = document.querySelector(".search-box button");

searchBtn.addEventListener("click", () => {

const location =
document.querySelector(".search-box input").value;

if(location === ""){
alert("Please enter a destination");
}
else{
alert(`Searching stays in ${location}`);
}

});