// AMERICH'S ARCHIVE
// Main JavaScript file

//Automativelly updat ethe copyright yr

const yearElement = document.getElementById("year")

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

console.log("Welcome to Americh's Archive!")