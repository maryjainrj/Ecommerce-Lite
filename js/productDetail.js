"use strict";
// Author: Mary Jain Joshy - 9019215
import { fetchData, formatPrice, createElement } from './dataFunctions.js';

let product = {};

async function loadProductDetail() {
    const productId = new URLSearchParams(window.location.search).get('id');
    
    if (!productId) {
        $('#productDetail').html('<p>Product not found.</p>').fadeIn();
        return;
    }

    try {
        product = await fetchData(`https://dummyjson.com/products/${productId}`);
        displayProductDetail(product);
    } catch (err) {
        $('#productDetail').html('<p style="color: red">Error loading product detail. Please try again.</p>').fadeIn();
    }
}

function displayProductDetail(product) {
    const $container = $('#productDetail');
    $container.empty();

    const $productDetail = $(createElement('div', 'product-detail-card')).hide();
    $productDetail.html(`
        <div class="product-card">
            <img src="${product.thumbnail}" alt="${product.title}" class="product-image">
            <div class="product-details">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-price">${formatPrice(product.price)}</p>
                <p class="product-category"><strong>Category:</strong> ${product.category}</p>
                <p class="product-description"><strong>Description:</strong> ${product.description}</p>
                <div class="product-actions">
                    <label for="quantity-${product.id}" class="quantity-label">Quantity:</label>
                    <input type="number" id="quantity-${product.id}" class="quantity-input" value="1" min="1">
                    <button class="add-to-cart" data-product-id="${product.id}">Add to Cart</button>
                    <a href="cart.html"><button class="go-to-cart">Go to Cart</button></a>
                </div>
            </div>
        </div>
    `);

    $container.append($productDetail);
    $productDetail.fadeIn(500);

    // Add to Cart event listener
    $('.add-to-cart').on('click', function() {
        const productId = $(this).data('product-id');
        const quantity = parseInt($(`#quantity-${productId}`).val());
        if (quantity < 1) {
            alert('Please select a valid quantity.');
            return;
        }
        addToCart(product, quantity);
    });
}

function addToCart(product, quantity) {
    try {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingProductIndex = cart.findIndex(item => item.product.id === product.id);

        if (existingProductIndex !== -1) {
            cart[existingProductIndex].quantity += quantity;
        } else {
            cart.push({ product, quantity });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        $('#productDetail').prepend('<p style="color: green">Added to cart successfully!</p>').fadeIn();
        setTimeout(() => $('#productDetail p').fadeOut(), 2000);
    } catch (err) {
        $('#productDetail').prepend('<p style="color: red">Error adding to cart. Please try again.</p>').fadeIn();
        setTimeout(() => $('#productDetail p').fadeOut(), 2000);
    }
}

$(document).ready(() => {
    loadProductDetail();
});