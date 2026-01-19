"use strict";
// Author: Mary Jain Joshy - 9019215
import { formatPrice } from './dataFunctions.js';

$(document).ready(() => {
    $('#hamburger').click(() => {
        $('.nav-modern').slideToggle(300);
    });

    // Load order details
    const orderDetails = JSON.parse(sessionStorage.getItem('orderDetails')) || [];
    const user = JSON.parse(sessionStorage.getItem('user')) || {};
    const $container = $('#orderDetails');
    const $totalContainer = $('#orderTotal');

    if (orderDetails.length === 0) {
        $container.html('<p>No order details available.</p>');
        $totalContainer.html('<p>Total: $0.00</p>');
        return;
    }

    // Display user greeting
    if (user.name) {
        $('#userGreeting').html(`Thank you for your order, ${user.name}!`);
    }

    $container.empty();
    let total = 0;

    orderDetails.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        total += itemTotal;
        const $orderItem = $(`
            <div class="cart-item">
                <img src="${item.product.thumbnail}" alt="${item.product.title}" class="cart-product-image">
                <h3>${item.product.title}</h3>
                <p>Price: ${formatPrice(item.product.price)}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Total: ${formatPrice(itemTotal)}</p>
            </div>
        `).hide();
        $container.append($orderItem);
        $orderItem.fadeIn(300);
    });

    $totalContainer.html(`<p><strong>Total:</strong> ${formatPrice(total)}</p>`);
});