
/* js/lib_meal_suggestion.js */
// Author: Mary Jain Joshy - 9019215
export function processProductSuggestion(productId) {
    const suggestions = {
        1: "Use with hydrating moisturizer.",
        2: "Perfect after a night serum.",
        3: "Apply before makeup for best results."
    };
    return suggestions[productId] || "Great choice for everyday use!";
}