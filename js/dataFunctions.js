"use strict";
// Author: Mary Jain Joshy - 9019215

export async function fetchData(url, options = {}) {
    try {
        const res = await fetch(url, options);
        if (!res.ok) throw new Error(`API Error: ${res.status} - ${res.statusText}`);
        return await res.json();
    } catch (err) {
        console.error("Fetch failed:", err);
        throw err;
    }
}

// Format price to USD
export function formatPrice(price) {
    return `$${parseFloat(price).toFixed(2)}`;
}

// Format date to readable format
export function formatDate(date) {
    return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

// Create DOM element
export function createElement(tag, className = "", html = "") {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (html) el.innerHTML = html;
    return el;
}

// CRUD Operations
export async function createProduct(productData) {
    try {
        const response = await fetchData("https://dummyjson.com/products/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(productData)
        });
        return { success: true, message: "Product created successfully", data: response };
    } catch (err) {
        return { success: false, message: `Failed to create product: ${err.message}` };
    }
}

export async function updateProduct(id, productData) {
    try {
        const response = await fetchData(`https://dummyjson.com/products/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(productData)
        });
        return { success: true, message: "Product updated successfully", data: response };
    } catch (err) {
        return { success: false, message: `Failed to update product: ${err.message}` };
    }
}

export async function deleteProduct(id) {
    try {
        const response = await fetchData(`https://dummyjson.com/products/${id}`, {
            method: "DELETE"
        });
        return { success: true, message: "Product deleted successfully", data: response };
    } catch (err) {
        return { success: false, message: `Failed to delete product: ${err.message}` };
    }
}

// Debounce function for search/filter
export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}