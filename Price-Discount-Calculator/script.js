
// ========================================
// PRICE & DISCOUNT CALCULATOR
// Assignment No. 2 - JavaScript Fundamentals
// ========================================


// STEP 1: Declare product variables

let productName = "Wireless Headphones";
let basePrice = 1200;
let discountPercent = 20;
let taxRate = 18;
let stockStatus = "in_stock";


// STEP 2: Calculate discounted price

function calculateDiscountedPrice(price, discount) {

    let discountAmount = (price * discount) / 100;

    let discountedPrice = price - discountAmount;

    return discountedPrice;
}


// STEP 3: Calculate tax amount

function calculateTax(price, taxRate) {

    let taxAmount = (price * taxRate) / 100;

    return taxAmount;
}


// STEP 4: Calculate final price

function calculateFinalPrice(price, discount, taxRate) {

    let discountedPrice = calculateDiscountedPrice(price, discount);

    let taxAmount = calculateTax(discountedPrice, taxRate);

    let finalPrice = discountedPrice + taxAmount;

    return finalPrice;
}


// STEP 5: Check free shipping eligibility

function isFreeShipping(finalPrice) {

    if (finalPrice >= 500) {

        return "Free Shipping";

    } else {

        return "Shipping: Rs.49";

    }
}


// STEP 6: Check product stock status

function getStockMessage(status) {

    if (status === "in_stock") {

        return "In Stock";

    } else if (status === "limited") {

        return "Limited Stock";

    } else if (status === "out_of_stock") {

        return "Out of Stock";

    } else {

        return "Invalid Stock Status";

    }
}


// STEP 7: Call all the functions

let discountedPrice = calculateDiscountedPrice(
    basePrice,
    discountPercent
);

let taxAmount = calculateTax(
    discountedPrice,
    taxRate
);

let finalPrice = calculateFinalPrice(
    basePrice,
    discountPercent,
    taxRate
);

let shippingMessage = isFreeShipping(finalPrice);

let stockMessage = getStockMessage(stockStatus);


// STEP 8: Print complete price summary

console.log("================================");
console.log("      PRODUCT PRICE SUMMARY     ");
console.log("================================");

console.log("Product Name:", productName);

console.log("Base Price: Rs.", basePrice);

console.log("Discount Percentage:", discountPercent + "%");

console.log("Discounted Price: Rs.", discountedPrice.toFixed(2));

console.log("Tax Rate:", taxRate + "%");

console.log("Tax Amount: Rs.", taxAmount.toFixed(2));

console.log("Final Price: Rs.", finalPrice.toFixed(2));

console.log("Shipping:", shippingMessage);

console.log("Stock Status:", stockMessage);

console.log("================================");
