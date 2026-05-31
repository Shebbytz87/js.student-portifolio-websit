// 1. DIGITAL CLOCK FUNCTION
function startClock() {
    // Get the HTML element where the clock will display
    const clockElement = document.getElementById('digital-clock');
    
    // setInterval runs this function every 1000 milliseconds (1 second)
    setInterval(function() {
        const now = new Date(); // Creates a date object with current time
        let hours = now.getHours();
        let minutes = now.getMinutes();
        let seconds = now.getSeconds();

        // Format: Add a leading zero if the number is less than 10 (e.g., 05 instead of 5)
        hours = hours < 10 ? '0' + hours : hours;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        seconds = seconds < 10 ? '0' + seconds : seconds;

        // Display the time in the HTML element
        clockElement.textContent = hours + ":" + minutes + ":" + seconds;
    }, 1000);
}

// 2. TYPEWRITER EFFECT FUNCTION
const message = "Welcome to Wagumu BIT Group Portfolio Website!"; 
let index = 0;

function typeWriter() {
    if (index < message.length) {
        // charAt(index) grabs one letter at a time and appends it to the h2 element
        document.getElementById('welcome-text').textContent += message.charAt(index);
        index++;
        // setTimeout waits 100ms before typing the next letter
        setTimeout(typeWriter, 100);
    }
}

// 3. EVENT LISTENER (Trigger when page loads)
// This runs both functions automatically as soon as the website opens
window.addEventListener('DOMContentLoaded', function() {
    startClock();
    typeWriter();
});