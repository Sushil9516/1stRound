// Problem-3: Odd series pattern variation

function oddSeriesPattern(n) {
  let result = [];
  for (let i = 1; i <= n; i++) {
    let odd = 2 * i - 1;
    if (odd <= n * 2 - 1 && odd <= n * 2 - (n % 2 === 0 ? 1 : 0)) {
      result.push(odd);
    }
  }
  return result;
}

// Example
console.log("Input=6 =>", oddSeriesPattern(6).join(", "));
