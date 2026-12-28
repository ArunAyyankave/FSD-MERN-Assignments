// ==========================================
// A. PRODUCT VARIABLES (global scope)
// ==========================================
const name = "Wireless Headphones";
const basePrice = 800;
const discountPercent = 10;
const taxRate = 18;
const stockStatus = "in_stock"; // 'in_stock', 'limited' or 'out_of_stock'


// ==========================================
// B. FUNCTIONS
// ==========================================

// Function 1: returns the price after discount
function calculateDiscountedPrice(price, discount) {
    let discountAmount = price * discount / 100;
    let discountedPrice = price - discountAmount;
    return discountedPrice;
}

// Function 2: returns only the tax amount
function calculateTax(price, taxRate) {
    let taxAmount = price * taxRate / 100;
    return taxAmount;
}

// Function 3: uses Function 1 and Function 2
function calculateFinalPrice(price, discount, taxRate) {
    let discountedPrice = calculateDiscountedPrice(price, discount);
    let taxAmount = calculateTax(discountedPrice, taxRate); // tax on discounted price
    let finalPrice = discountedPrice + taxAmount;
    return finalPrice;
}

// Function 4: shipping message
function isFreeShipping(finalPrice) {
    if (finalPrice >= 500) {
        return "Free Shipping";
    } else {
        return "Shipping: Rs.49";
    }
}

// Function 5: stock message
function getStockMessage(status) {
    switch (status) {
        case "in_stock":
            return "In Stock";
        case "limited":
            return "Limited Stock";
        case "out_of_stock":
            return "Out of Stock";
        default:
            return "Invalid Stock Status";
    }
}

// Function 6: prints the complete summary
function printPriceSummary(productName, price, discount, tax, stock) {
    let discountedPrice = calculateDiscountedPrice(price, discount);
    let discountAmount = price - discountedPrice;
    let taxAmount = calculateTax(discountedPrice, tax);
    let finalPrice = calculateFinalPrice(price, discount, tax);
    let shippingInfo = isFreeShipping(finalPrice);
    let stockMessage = getStockMessage(stock);

    console.log("========== PRODUCT PRICE SUMMARY ==========");
    console.log("");
    console.log("Product Name: " + productName);
    console.log("Original Price: Rs. " + price);
    console.log("Discount: " + discount + "%");
    console.log("Discount Amount: Rs. " + discountAmount.toFixed(2));
    console.log("Discounted Price: Rs. " + discountedPrice.toFixed(2));
    console.log("Tax Rate: " + tax + "%");
    console.log("Tax Amount: Rs. " + taxAmount.toFixed(2));
    console.log("Final Price: Rs. " + finalPrice.toFixed(2));
    console.log("Shipping: " + shippingInfo);
    console.log("Stock Status: " + stockMessage);
    console.log("");
    console.log("============================================");
}


// ==========================================
// CALL THE SUMMARY with the product variables
// ==========================================
printPriceSummary(name, basePrice, discountPercent, taxRate, stockStatus);


// ==========================================
// TEST CASES (remove the // to try each one)
// ==========================================
 printPriceSummary("USB Cable", 200, 5, 12, "limited");
// printPriceSummary("Keyboard", 1500, 20, 18, "out_of_stock");
// printPriceSummary("Mouse", 400, 0, 18, "sold_out");
// printPriceSummary("Notebook", 500, 0, 0, "in_stock");