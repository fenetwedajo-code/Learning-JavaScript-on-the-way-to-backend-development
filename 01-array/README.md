# 01-arrays

## My Notes

### Array basics

An array is an ordered list of values stored in a single variable. Each value is called an element, and each one has a numbered position called an index , starting from 0.

```js
const products = ["laptop", "mouse", "keyboard"];
```

// index: 0 1 2

**Index:** counting starts at (0). the last element is at index(array.length-1)

```js
const products = ["laptop", "mouse", "keyboard"];

console.log(products[0]);
console.log(products[product.length - 1]);
```

\*\*pop/push: used to change the original array by removing and adding new item. pop(remove last item), push(add new item at the end ).

\*\*slice: used to copy parts of an array without changing the original array. product.slice(1,4)=> copies element at the 1 index up to 3 element it doesn't include at the 4 element.

```js
products.push("phone"); // add phone at the end
products.pop(); // remove phone from the last
console.log(product.slice(1, 3)); // prints element at the 1 and 2
```

#### map

\*\*map takes an array , applies every transformation to every item, and gives a new array with the result.

```js
const numbers = [1, 2, 3];
const doubled = numbers.map((n) => n * 2);

console.log(doubled); // [2, 4, 6]
console.log(numbers); // [1, 2, 3]  (original untouched)
```
