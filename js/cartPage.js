"use strict";
// Author: Mary Jain Joshy - 9019215
function formatPrice(price) {
    return `$${parseFloat(price).toFixed(2)}`;
}

function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const $container = $('#cartItems');
    const $totalContainer = $('#cartTotal');

    if (cart.length === 0) {
        $container.html('<p>Your cart is empty.</p>');
        $totalContainer.html('<p>Total: $0.00</p>');
        $('#placeOrderBtn').prop('disabled', true);
        return;
    }

    $container.empty();
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.product.price * item.quantity;
        total += itemTotal;
        const $cartItem = $(`
            <div class="cart-item" data-index="${index}">
                <img src="${item.product.thumbnail}" alt="${item.product.title}" class="cart-product-image">
                <h3>${item.product.title}</h3>
                <p>Price: ${formatPrice(item.product.price)}</p>
                <div class="quantity-control">
                    <label for="quantity-${index}">Quantity:</label>
                    <input type="number" id="quantity-${index}" class="quantity-input" value="${item.quantity}" min="1">
                </div>
                <p>Total: ${formatPrice(itemTotal)}</p>
                <button class="remove-item" data-index="${index}">Remove</button>
            </div>
        `).hide();
        $container.append($cartItem);
        $cartItem.fadeIn(300);
    });

    $totalContainer.html(`<p><strong>Total:</strong> ${formatPrice(total)}</p>`);
    $('#placeOrderBtn').prop('disabled', false);
}

function updateCart(index, newQuantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (newQuantity < 1) {
        $('#cartItems').prepend('<p style="color: red">Quantity must be at least 1.</p>').fadeIn();
        setTimeout(() => $('#cartItems p').fadeOut(), 2000);
        return false;
    }
    cart[index].quantity = newQuantity;
    localStorage.setItem('cart', JSON.stringify(cart));
    return true;
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
}

function checkUserLogin() {
    const user = JSON.parse(sessionStorage.getItem('user'));
    if (user && user.name) {
        $('#userName').text(`Welcome, ${user.name}`).show();
        $('#logoutLink').show();
        $('#placeOrderBtn').show();
        $('#loginPrompt').hide();
    } else {
        $('#userName').hide();
        $('#logoutLink').hide();
        $('#placeOrderBtn').hide();
        $('#loginPrompt').show();
    }
}

$(document).ready(() => {
    // Check user login status
    checkUserLogin();

    // Logout functionality
    $('#logoutLink').on('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('user');
        $('#cartItems').prepend('<p style="color: green">Logged out successfully!</p>').fadeIn();
        setTimeout(() => $('#cartItems p').fadeOut(), 2000);
        setTimeout(() => { window.location.href = 'index.html'; }, 2000);
    });

    $('#hamburger').click(() => {
        $('.nav-modern').slideToggle(300);
    });

    loadCart();

    // Update quantity
    $(document).on('change', '.quantity-input', function() {
        const $input = $(this);
        const index = $input.closest('.cart-item').data('index');
        const newQuantity = parseInt($input.val());

        if (updateCart(index, newQuantity)) {
            loadCart(); // Refresh cart display
            $input.closest('.cart-item').find('p:last').css('color', 'green').text('Updated!').fadeIn();
            setTimeout(() => $input.closest('.cart-item').find('p:last').css('color', 'inherit').text(`Total: ${formatPrice(newQuantity * JSON.parse(localStorage.getItem('cart'))[index].product.price)}`), 1000);
        } else {
            $input.val(JSON.parse(localStorage.getItem('cart'))[index].quantity); // Revert to previous value
        }
    });

    // Remove item
    $(document).on('click', '.remove-item', function() {
        const index = $(this).data('index');
        removeItem(index);
        loadCart(); // Refresh cart display
        $('#cartItems').prepend('<p style="color: green">Item removed successfully!</p>').fadeIn();
        setTimeout(() => $('#cartItems p').fadeOut(), 2000);
    });

    // Go back to the products page
    $('#goBackBtn').on('click', () => {
        window.location.href = 'products.html';
    });

    // Place order
    $('#placeOrderBtn').on('click', () => {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart.length === 0) {
            $('#cartItems').prepend('<p style="color: red">Your cart is empty.</p>').fadeIn();
            setTimeout(() => $('#cartItems p').fadeOut(), 2000);
            return;
        }
        // Store cart details in sessionStorage for order confirmation page
        sessionStorage.setItem('orderDetails', JSON.stringify(cart));
        localStorage.removeItem('cart'); // Clear the cart
        window.location.href = 'order-confirmation.html';
    });

    $('#newsletterForm').on('submit', e => {
        e.preventDefault();
        const email = $('#newsletterForm input[type="email"]').val();
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            $('#cartItems').prepend('<p style="color: red">Please enter a valid email address.</p>').fadeIn();
            setTimeout(() => $('#cartItems p').fadeOut(), 2000);
            return;
        }
        $('#cartItems').prepend('<p style="color: green">Thank you for subscribing!</p>').fadeIn();
        setTimeout(() => $('#cartItems p').fadeOut(), 2000);
        $('#newsletterForm')[0].reset();
    });
});