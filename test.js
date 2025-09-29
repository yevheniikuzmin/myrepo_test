// Example array
const dataArray = [10, 20, 30, 40, 50];

// Function to get data at a specific index
function getData(arr, index) {
  if (index >= 0 && index < arr.length) {
    return arr[index];
  } else {
    return 'Index out of bounds';
  }
}

// Usage
console.log(getData(dataArray, 2)); // Output: 30