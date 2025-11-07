document.addEventListener('DOMContentLoaded', () => {
    // Handle active navigation link
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default link behavior for demonstration
            navLinks.forEach(item => item.classList.remove('active')); // Remove active from all
            this.classList.add('active'); // Add active to clicked link
            // In a real app, you'd load new content here based on the clicked link
            console.log(`Navigated to: ${this.textContent.trim()}`);
        });
    });

    // Handle filter button active state (optional)
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
            console.log(`Filter changed to: ${this.textContent.trim()}`);
            // In a real app, you'd filter cards based on this selection
        });
    });

    // Placeholder for "Ask Shiela's Hub" input submission
    const askShielasHubInput = document.querySelector('.ask-myhub-card .chat-input-area input'); // Class name remains as originally defined in HTML
    const askShielasHubSendBtn = document.querySelector('.ask-myhub-card .chat-input-area button:last-child');

    askShielasHubSendBtn.addEventListener('click', () => {
        const message = askShielasHubInput.value.trim();
        if (message) {
            alert(`You asked Shiela's Hub: "${message}". (This would send to AI in a real app!)`); // Renamed alert
            askShielasHubInput.value = ''; // Clear input
        }
    });

    askShielasHubInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            askShielasHubSendBtn.click();
        }
    });

    // Placeholder for Quick Entry input submission
    const quickEntryInput = document.querySelector('.good-morning-card .quick-entry-input input');
    const quickEntrySendBtn = document.querySelector('.good-morning-card .quick-entry-input button');

    quickEntrySendBtn.addEventListener('click', () => {
        const entry = quickEntryInput.value.trim();
        if (entry) {
            alert(`Quick Entry for Shiela's Hub: "${entry}". (This would categorize and add to lists!)`); // Renamed alert
            quickEntryInput.value = ''; // Clear input
        }
    });

    quickEntryInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            quickEntrySendBtn.click();
        }
    });
});