"use strict";
// Author: Mary Jain Joshy - 9019215

$(document).ready(() => {
    $('#hamburger').click(() => {
        $('.nav-modern').slideToggle(300);
    });

    $('#loginForm').on('submit', function(e) {
        e.preventDefault();

        const email = $('#email').val().trim();
        const password = $('#password').val().trim();

        if (!email || !password) {
            $('#loginResult').html('<p style="color: red">All fields are required.</p>').fadeIn();
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            $('#loginResult').html('<p style="color: red">Invalid email format.</p>').fadeIn();
            return;
        }

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            $('#loginResult').html('<p style="color: red">Invalid email or password.</p>').fadeIn();
            return;
        }

        sessionStorage.setItem('user', JSON.stringify({ name: user.name, email: user.email }));
        $('#loginResult').html('<p style="color: green">Login successful! Redirecting...</p>').fadeIn();
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    });
});