/* js/lib_order_processing.js */
// Author: Mary Jain Joshy - 9019215
export function processOrder(orderData) {
    if (!orderData.productId || !orderData.quantity || !orderData.customerName || !orderData.address) {
        return { success: false, message: "All fields are required." };
    }
    return { success: true, message: `Order placed successfully for product #${orderData.productId} (Qty: ${orderData.quantity})` };
}
