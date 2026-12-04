function checkOrder(available, ordered) {
  if (ordered === 0) {
    return "Your order is empty";
  }

  if (available < ordered) {
    return "Your order is too large, we don’t have enough goods.";
  }

  return "Your order is accepted";
}

// Empty
console.log(checkOrder(10, 0));
// Too large  
console.log(checkOrder(5, 12));
// Accepted  
console.log(checkOrder(20, 7));