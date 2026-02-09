function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== "number" || typeof discount !== "number") {
        return "Invalid";
    }
    if (discount < 0 || discount > 100) {
        return "Invalid";
    }
    else {
        let discountPrice = currentPrice - (currentPrice * discount) / 100;
        return discountPrice.toFixed(3);
    }

}


let discountPrice = newPrice(500, "5");

console.log(discountPrice)
