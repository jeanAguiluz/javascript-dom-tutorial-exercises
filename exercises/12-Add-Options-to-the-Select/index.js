let countries = ["USA", "France", "Italy", "Brazil", "Colombia", "Belize", "Venezuela"];

// Your code here
const selectElement = document.querySelector('#mySelect');

countries.forEach(country => {
    const newOption = document.createElement("option");
    newOption.value = country
    newOption.innerHTML = country
    selectElement.appendChild(newOption);
})
selectElement.addEventListener("change", (event) => {
    alert(event.target.value);
})
    
