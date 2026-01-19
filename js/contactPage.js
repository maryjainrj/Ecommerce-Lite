"use strict";
// Author: Mary Jain Joshy - 9019215

$(document).ready(() => {
    const user = JSON.parse(sessionStorage.getItem('user'));
    if (user && user.name) {
        $('#userName').text(`Welcome, ${user.name}`).show();
        $('#logoutLink').show();
    } else {
        $('#userName').hide();
        $('#logoutLink').hide();
    }

    // Logout functionality
    $('#logoutLink').on('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('user');
        alert('Logged out successfully!');
        window.location.href = 'index.html';
    });

    // Contact form submission
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        const name = $('#name').val().trim();
        const email = $('#email').val().trim();
        const message = $('#message').val().trim();

        if (!name || !email || !message) {
            $('#contactResult').html('<p style="color: red">All fields are required</p>').fadeIn();
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            $('#contactResult').html('<p style="color: red">Invalid email format</p>').fadeIn();
            return;
        }

        // Display simple on-page message
        $('#contactResult').html('<p style="color: green">Your enquiry is submitted successfully!</p>')
            .fadeIn()
            .delay(2000)
            .fadeOut();
        
        // Reset the form
        this.reset();
    });
});