function findCommonElements(arr1, arr2) {
  return arr1.filter(element => arr2.includes(element));
}

const arr1 = [1, 2, 3];
const arr2 = [2, 3, 4];

const result = findCommonElements(arr1, arr2);

console.log(result); 

