function rotateArray(arr, k) {
  
  k = k % arr.length;

  const cut = arr.slice(-k); 
  const rest = arr.slice(0, arr.length - k);
  return cut.concat(rest);
}

console.log(rotateArray([1, 2, 3, 4, 5, 6, 7], 3));

