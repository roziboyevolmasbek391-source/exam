function majorityElement(nums) {
  const count = {};
  const n = nums.length;

  for (let num of nums) {
    count[num] = (count[num] || 0) + 1;
    if (count[num] > n / 2) {
      return num;
    }
  }

  return null; 
}

console.log(majorityElement([3, 3, 4, 2, 3, 3, 3])); 