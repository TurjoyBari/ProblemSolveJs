/*function signature/sample */
function newPrice(currentPrice, discount) {
  if (typeof currentPrice === 'number' && typeof discount === 'number') {
    let discountAmount = (currentPrice * discount) / 100;

    currentPrice = currentPrice - discountAmount;

    let flotNumber = currentPrice.toFixed(3);

    return flotNumber;
  } else {
    return "Invalid";
  }
}

let output = newPrice(500, "5");
console.log(output);
