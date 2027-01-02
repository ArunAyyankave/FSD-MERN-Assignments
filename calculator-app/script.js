const productName = "Laptop"
const basePrice = "100000"
const discountPercentage = "20"
const taxRate = "5"
const stockStatus = "in_stock"

// calculate discount price

function  calculateDiscountPrice(price,discount) {
    const discountAmount = (price*discount)/100
    return price - discountAmount;
    
}

// calculate tax

function calculateTax(taxRate,price) {
    return  (taxRate*price)/100
}

// calculate final price 

function calculateFinalPrice(price, discount, taxRate) {
    const discountedPrice = calculateDiscountPrice(price, discount);
    const taxAmount = calculateTax(discountedPrice, taxRate);

    return discountedPrice + taxAmount;
}

// 5. Check Free Shipping

function isFreeShipping(finalPrice) {
    if (finalPrice >= 500) {
        return "Free Shipping";
    } else {
        return "Shipping: Rs.49";
    }
}


// 6. Get Stock Message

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


// 7. Call Functions

const discountedPrice = calculateDiscountPrice(basePrice, discountPercentage);

const taxAmount = calculateTax(discountedPrice, taxRate);

const finalPrice = calculateFinalPrice(basePrice, discountPercentage, taxRate);

const shippingMessage = isFreeShipping(finalPrice);

const stockMessage = getStockMessage(stockStatus);


// 8. Print Price Summary

console.log("Product Name:", productName);
console.log("Original Price: Rs.", basePrice);
console.log("Discount:", discountPercentage + "%");
console.log("Discounted Price: Rs.", discountedPrice);
console.log("Tax:", taxRate + "%");
console.log("Tax Amount: Rs.", taxAmount);
console.log("Final Price: Rs.", finalPrice);
console.log("Shipping:", shippingMessage);
console.log("Stock Status:", stockMessage);
