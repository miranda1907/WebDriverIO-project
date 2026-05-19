# Inventory Sorting Test

## Overview
This project contains automated tests for the login and inventory pages.  
The inventory tests provided in files: `validation.test.js` and `cart.test.js` validate product sorting and product add/remove functionality.

## Sorting Validation Logic

The sorting test verifies that the "Price (low to high)" option works correctly.

### Steps:
1. Log in as `standard_user`.
2. Select the sorting option: **Price (low to high)**.
3. Extract all product prices from the UI and save them in an array.
4. Iterate over the array elements and convert the price values to numbers by replacing symbol `$` with `""` and then using `parseFloat`(since all product prices on the target website are floats).
5. Create a sorted copy of the extracted prices with `sort()` method by passing the `compare function (a, b) => a - b`.
6. Compare both arrays.

### Validation:
- If the UI is correctly sorted:

```js
prices = [7.99, 9.99, 15.99, 15.99, 29.99, 49.99]
sortedPrices = [7.99, 9.99, 15.99, 15.99, 29.99, 49.99]

const sortedPrices = [...prices].sort((a, b) => a - b);
expect(prices).toEqual(sortedPrices);

```
---
## How to Run Tests

npm install

npm run wdio 