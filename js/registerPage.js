"use strict";
// Author: Mary Jain Joshy - 9019215

$(document).ready(() => {
    $('#hamburger').click(() => {
        $('.nav-modern').slideToggle(300);
    });

    $('#registerForm').on('submit', function(e) {
        e.preventDefault();

        const name = $('#name').val().trim();
        const email = $('#email').val().trim();
        const password = $('#password').val().trim();

        if (!name || !email || !password) {
            $('#registerResult').html('<p style="color: red">All fields are required.</p>').fadeIn();
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            $('#registerResult').html('<p style="color: red">Invalid email format.</p>').fadeIn();
            return;
        }

        if (password.length < 6) {
            $('#registerResult').html('<p style="color: red">Password must be at least 6 characters long.</p>').fadeIn();
            return;
        }

        // Check if user already exists
        let users = JSON.parse(localStorage.getItem('users')) || [];
        if (users.some(u => u.email === email)) {
            $('#registerResult').html('<p style="color: red">Email already registered.</p>').fadeIn();
            return;
        }

        users.push({ name, email, password });
        localStorage.setItem('users', JSON.stringify(users));

        sessionStorage.setItem('user', JSON.stringify({ name, email }));
        $('#registerResult').html('<p style="color: green">Registration successful! Redirecting...</p>').fadeIn();
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    });
});