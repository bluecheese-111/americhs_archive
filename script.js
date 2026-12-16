
// AMERICH'S ARCHIVE
// Main JavaScript file

// Automatically update the copyright year

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

console.log("Welcome to Americh's Archive!");
