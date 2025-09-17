// Problem-2: Generate odd numbers till given input
function oddSeries(n) {
  let result = [];
  for (let i = 1; i <= n; i++) {
    result.push(2 * i - 1);
  }
  return result;
}

// Example
console.log("Input=4 =>", oddSeries(4).join(", "));
