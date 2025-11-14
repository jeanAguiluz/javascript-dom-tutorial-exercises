let button = document.getElementById("superDuperButton");
button.addEventListener("click", function() {
	// Your code here
	const div = document.createElement("div");
	div.innerHTML = "Hello World" 
	div.style.background = "yellow"
	console.log(div);
	document.body.appendChild(div);
});
