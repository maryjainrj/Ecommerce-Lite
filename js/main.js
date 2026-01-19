"use strict";
// Author: Mary Jain Joshy - 9019215
import { fetchData, formatPrice, createElement, debounce } from './dataFunctions.js';

$(document).ready(() => {
    // Hamburger menu toggle
    $('#hamburger').click(() => {
        $('.nav-modern').slideToggle(300);
    });

    // Fetch and render featured products
    const loadProducts = async () => {
        try {
            const data = await fetchData('https://dummyjson.com/products?limit=6');
            const productGrid = $('#productGrid');
            productGrid.empty();
            data.products.forEach(product => {
                const $card = $(createElement('div', 'product-card')).hide();
                $card.html(`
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
                `);
                productGrid.append($card);
                $card.fadeIn(500);
            });
        } catch (err) {
            $('#productGrid').html('<p style="color: red">Error fetching products. Please try again later.</p>').fadeIn();
        }
    };

    loadProducts();

    // Filter and search functionality
    const filterProducts = debounce(async () => {
        const category = $('#categoryFilter').val();
        const search = $('#searchBar').val().toLowerCase();
        try {
            const url = category ? `https://dummyjson.com/products/category/${category}?limit=6` : 'https://dummyjson.com/products?limit=6';
            const data = await fetchData(url);
            const filtered = data.products.filter(p => p.title.toLowerCase().includes(search));
            const productGrid = $('#productGrid');
            productGrid.empty();
            filtered.forEach(p => {
                const $card = $(createElement('div', 'product-card')).hide();
                $card.html(`
                    <img src="${p.thumbnail}" alt="${p.title}" class="product-image">
                    <div class="product-details">
                        <h3 class="product-title">${p.title}</h3>
                        <p class="product-price">${formatPrice(p.price)}</p>
                        <p class="product-category"><strong>Category:</strong> ${p.category}</p>
                        <p class="product-description"><strong>Description:</strong> ${p.description}</p>
                        <div class="product-actions">
                            <label for="quantity-${p.id}" class="quantity-label">Quantity:</label>
                            <input type="number" id="quantity-${p.id}" class="quantity-input" value="1" min="1">
                            <button class="add-to-cart" data-product-id="${p.id}">Add to Cart</button>
                            <a href="cart.html"><button class="go-to-cart">Go to Cart</button></a>
                        </div>
                    </div>
                `);
                productGrid.append($card);
                $card.fadeIn(500);
            });
            if (filtered.length === 0) {
                productGrid.html('<p>No products found.</p>').fadeIn();
            }
        } catch (err) {
            $('#productGrid').html('<p style="color: red">Error filtering products. Please try again.</p>').fadeIn();
        }
    }, 300);

    $('.filter-button').click(filterProducts);
    $('#searchBar').on('input', filterProducts);

    // Add to Cart functionality
    $(document).on('click', '.add-to-cart', async function() {
        const productId = $(this).data('product-id');
        const quantity = parseInt($(`#quantity-${productId}`).val());
        try {
            const product = await fetchData(`https://dummyjson.com/products/${productId}`);
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            const existingProductIndex = cart.findIndex(item => item.product.id === product.id);
            if (existingProductIndex !== -1) {
                cart[existingProductIndex].quantity += quantity;
            } else {
                cart.push({ product, quantity });
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            alert(`Added ${quantity} of ${product.title} to cart!`);
        } catch (err) {
            alert('Error adding product to cart. Please try again.');
        }
    });

    // Newsletter form submission
    $('#newsletterForm').submit(e => {
        e.preventDefault();
        const email = $('#newsletterForm input[type="email"]').val();
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        alert('Thank you for subscribing!');
        $('#newsletterForm')[0].reset();
    });
});