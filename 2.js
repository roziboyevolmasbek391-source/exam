const sortByFrequency = arr => {
  const freq = {};
  arr.forEach(n => freq[n] = (freq[n] || 0) + 1);
  return arr.sort((a,b) => freq[b] - freq[a]);
};

const arr = [4 , 1 , 2 , 1 , 2 , 3 , 3 , 3 ];
console.log(sortByFrequency(arr));