/* js/orderPage.js */
"use strict";
// Author: Your Name
import { processOrder } from './lib_order_processing.js';
import { processProductSuggestion } from './lib_product_suggestion.js';  // Corrected from processProductSuggestion
import { fetchData } from './dataFunctions.js';

export const setupForm = () => {
    $(document).ready(() => {
        const $form = $('#orderForm');
        const $resultDiv = $('#orderResult');

        // Fetch product data for validation
        let products = [];
        fetchData('https://dummyjson.com/products')
            .then(data => {
                products = data.products;
            })
            .catch(err => {
                $resultDiv.html('<p style="color: red">Error loading product data</p>').fadeIn();
            });

        $form.on('submit', (e) => {
            e.preventDefault();

            const orderData = {
                productId: parseInt($('#productId').val()),
                quantity: parseInt($('#quantity').val()),
                customerName: $('#customerName').val().trim(),
                address: $('#address').val().trim()
            };

            // Additional validation
            const productExists = products.some(p => p.id === orderData.productId);
            if (!productExists) {
                $resultDiv.html('<p style="color: red">Invalid Product ID</p>')
                    .fadeIn()
                    .delay(3000)
                    .fadeOut();
                return;
            }

            if (orderData.quantity > 100) {
                $resultDiv.html('<p style="color: red">Quantity cannot exceed 100</p>')
                    .fadeIn()
                    .delay(3000)
                    .fadeOut();
                return;
            }

            const result = processOrder(orderData);
            
            if (result.success) {
                const suggestion = processProductSuggestion(orderData.productId);  
                const product = products.find(p => p.id === orderData.productId);
                $resultDiv.html(`
                    <p style="color: green">${result.message}</p>
                    <p>Product: ${product.title}</p>
                    <p>Tip: ${suggestion}</p>
                `).fadeIn();
                
                // Reset form with animation
                $form[0].reset();
                $form.find('input, textarea').animate({ opacity: 0 }, 300, function() {
                    $(this).animate({ opacity: 1 }, 300);
                });
            } else {
                $resultDiv.html(`<p style="color: red">${result.message}</p>`)
                    .fadeIn()
                    .delay(3000)
                    .fadeOut();
            }
        });
    });
};

setupForm();