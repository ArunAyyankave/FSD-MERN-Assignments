// product variables
let name="Smart Watch";
let basePrice=1000;
let discountPercent=10;
let taxRate=5;
let stockStatus="in_stock";

//calculate discount price
function calculateDiscountPrice(price,discount){
    return price-(price*discount/100);

}
//calulate tax amount
function calculateTax(price, taxRate){
    return price * taxRate / 100;
}
// Calculate Final Price
function calculateFinalPrice(price, discount, taxRate) {
    let discountedPrice = calculateDiscountPrice(price, discount);
    let tax = calculateTax(discountedPrice, taxRate);

    return discountedPrice + tax;
}
//check free shipping
function isFreeShipping(finalPrice){
    if( finalPrice >= 500){
        return "Free Shipping";
    } else {
        return "Shipping :Rs.49";
    }
}

//check stock status
function getStockMessage(status){
    if (status==="in_stock"){
        return "In Stock";

}else if(status==="limited"){
    return "Limited stiock";
    
}else if(status==="ou_of_stock"){
    return "Ount of stock";
}
else{
    return "Invalid Stock Status";
}
}
let discountPrice=calculateDiscountPrice(basePrice,discountPercent);
let taxAmount=calculateFinalPrice(basePrice,discountPercent,taxRate);
let finalPrice=calculateFinalPrice(basePrice,discountPercent,taxRate);
let shipping=isFreeShipping(finalPrice);
let stockMessage = getStockMessage(stockStatus);

// Print Price Summary
console.log("------ PRODUCT PRICE SUMMARY ------");
console.log("Product Name:", name);
console.log("Base Price: Rs.", basePrice);
console.log("Discount Percentage:", discountPercent + "%");
console.log("Discounted Price: Rs.", discountPrice);
console.log("Tax Rate:", taxRate + "%");
console.log("Tax Amount: Rs.", taxAmount);
console.log("Final Price: Rs.", finalPrice);
console.log("Shipping:", shipping);
console.log("Stock Status:", stockMessage);