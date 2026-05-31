// This function targets all <li> elements with the class 'skill-item'
document.querySelectorAll('.skill-item').forEach(function(item) {
    
    // Add a click event listener to each selected skill list item
    item.addEventListener('click', function(event) {
        // Prevent clicking sub-lists (like MySQL) from triggering the main toggle
        event.stopPropagation();
        
        // Find the specific paragraph with class 'skill-details' inside the clicked item
        const details = this.querySelector('.skill-details');
        
        // Toggle the 'hidden' class to show or hide the description dynamically
        details.classList.toggle('hidden');
    });
});