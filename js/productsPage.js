"use strict";
// Author: Mary Jain Joshy - 9019215

// Embedded utility functions (to avoid module dependency)
async function fetchData(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Network response was not ok');
    return response.json();
}

function formatPrice(price) {
    return `$${parseFloat(price).toFixed(2)}`;
}

function createElement(tag, className) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    return element;
}

function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

let products = [];
let limit = 12;
let skip = 0;
let total = 0;
let allProductsLoaded = false;

async function loadProducts(initialLoad = false) {
    try {
        const data = await fetchData(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
        if (initialLoad) {
            products = data.products;
            displayProducts(products);
        } else {
            products = [...products, ...data.products];
            displayProducts(data.products, true);
        }
        total = data.total;
        skip += limit;
        if (products.length >= total) {
            $('#loadMoreBtn').fadeOut();
            allProductsLoaded = true;
        }
    } catch (err) {
        $('#productsList').html('<p style="color: red">Error loading products. Please try again.</p>').fadeIn();
    }
}

function displayProducts(productsToShow, append = false) {
    const $container = $('#productsList');
    if (!append) $container.empty();
    productsToShow.forEach(product => {
        const $card = $(createElement('div', 'product-card')).hide();
        $card.html(`
            <a href="product-detail.html?id=${product.id}" style="text-decoration: none; color: inherit;">
                <img src="${product.thumbnail}" alt="${product.title}" class="product-image">
                <h3>${product.title}</h3>
                <p>${formatPrice(product.price)}</p>
                <p>${product.category}</p>
            </a>
            <button class="add-to-cart" data-product-id="${product.id}">Add to Cart</button>
        `);
        $container.append($card);
        $card.fadeIn(300);
    });
}

function checkUserLogin() {
    const user = JSON.parse(sessionStorage.getItem('user'));
    if (user && user.name) {
        $('#userName').text(`Welcome, ${user.name}`).show();
        $('#logoutLink').show();
    } else {
        $('#userName').hide();
        $('#logoutLink').hide();
    }
}

$(document).ready(() => {
    // Check user login status
    checkUserLogin();

    // Logout functionality
    $('#logoutLink').on('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('user');
        $('#productsList').prepend('<p style="color: green">Logged out successfully!</p>').fadeIn();
        setTimeout(() => $('#productsList p').fadeOut(), 2000);
        setTimeout(() => { window.location.href = 'index.html'; }, 2000);
    });

    // Hamburger menu toggle
    $('#hamburger').click(() => {
        $('.nav-modern').slideToggle(300);
    });

    loadProducts(true);

    // Load More Button
    $('#loadMoreBtn').on('click', () => {
        if (!allProductsLoaded) loadProducts();
    });

    // Search
    const searchProducts = debounce(() => {
        const search = $('#searchInput').val().toLowerCase();
        const filtered = products.filter(p => p.title.toLowerCase().includes(search));
        displayProducts(filtered);
    }, 300);
    $('#searchInput').on('input', searchProducts);

    // Sort
    $('#sortSelect').on('change', () => {
        const value = $('#sortSelect').val();
        let sorted = [...products];
        if (value === 'price-asc') sorted.sort((a, b) => a.price - b.price);
        if (value === 'price-desc') sorted.sort((a, b) => b.price - a.price);
        if (value === 'title') sorted.sort((a, b) => a.title.localeCompare(b.title));
        displayProducts(sorted);
    });

    // Category Filter
    $('#categoryFilter').on('change', async () => {
        const category = $('#categoryFilter').val();
        if (category === 'all') {
            skip = 0;
            products = [];
            allProductsLoaded = false;
            $('#loadMoreBtn').fadeIn();
            await loadProducts(true);
        } else {
            try {
                const data = await fetchData(`https://dummyjson.com/products/category/${category}`);
                products = data.products;
                displayProducts(data.products);
                $('#loadMoreBtn').fadeOut();
            } catch (err) {
                $('#productsList').html('<p style="color: red">Error loading category. Please try again.</p>').fadeIn();
            }
        }
    });

    // Add to Cart
    $(document).on('click', '.add-to-cart', async function() {
        const productId = $(this).data('product-id');
        try {
            const product = await fetchData(`https://dummyjson.com/products/${productId}`);
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            const existingProductIndex = cart.findIndex(item => item.product.id === product.id);
            if (existingProductIndex !== -1) {
                cart[existingProductIndex].quantity += 1;
            } else {
                cart.push({ product, quantity: 1 });
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            $('#productsList').prepend('<p style="color: green">Added ' + product.title + ' to cart!</p>').fadeIn();
            setTimeout(() => $('#productsList p').fadeOut(), 2000);
        } catch (err) {
            $('#productsList').prepend('<p style="color: red">Error adding product to cart. Please try again.</p>').fadeIn();
            setTimeout(() => $('#productsList p').fadeOut(), 2000);
        }
    });

    $('#newsletterForm').on('submit', e => {
        e.preventDefault();
        const email = $('#newsletterForm input[type="email"]').val();
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            $('#productsList').prepend('<p style="color: red">Please enter a valid email address.</p>').fadeIn();
            setTimeout(() => $('#productsList p').fadeOut(), 2000);
            return;
        }
        $('#productsList').prepend('<p style="color: green">Thank you for subscribing!</p>').fadeIn();
        setTimeout(() => $('#productsList p').fadeOut(), 2000);
        $('#newsletterForm')[0].reset();
    });
});