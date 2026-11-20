//Second Largest Number
const data = [1, 2, 3, 4, 44, 55, 66, 5, 4];
const result = [...data].sort((a, b) => b - a)[1];
// console.log(result)

// Remove the Duplicate

// to solve this problem we have 2 ways one is with the use of Set method and another one is use filter and indexof method ill show you both ways
// Aap: "Real-world ya modern JS mein main Set hi use karunga kyunki yeh clean, readable, aur $O(n)$ time mein duplicates hatata hai."

const arr = [1, 2, 2, 3, 4, 4, 5];

const unique = arr.filter((item, index) => arr.indexOf(item) === index);
const unique2 = [...new Set(arr)];
// console.log(unique2)

//Flatten the Array

const arr1 = [1, 2, 3, [3, 4], [5]];
// const res = arr1.flat()
const res = [...new Set(arr.flat())];
// console.log(res)

//Check Frequency
const arr2 = ["a", "b", "a", "c", "b", "a"];
const res1 = arr2.reduce((acc, ch) => {
  acc[ch] = (acc[ch] || 0) + 1;
  return acc;
}, {});
// console.log(res1);

//Even & Odd
const arr3 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const even = arr3.filter((n) => n % 2 == 0);
const odd = arr3.filter((n) => n % 2 !== 0);
// console.log(odd);

//sum and average
const nums5 = [10, 20, 30, 40];
const result2 = nums5.reduce((total , n) => total + n , 0)
const avg = result2 / nums5.length
// console.log(avg)

//remove the false value 

const arr4 = [0, 1, false, 2, '', 3, null, undefined, NaN, 'hi']
const result4 = arr4.filter(Boolean)
// console.log(result4)

//intersection of 2 arrays 

const a1 = [1,2,3,4,5]
const b1 = [ 1,,6,4,5,7,8]

const a1b1 = a1.filter(x => b1.includes(x))
// console.log(a1b1)

//Chunk array into size k 

// function chunkedArray(arr , size){
//     const result = []
//     for(let i = 0 ; i < arr.length ; i = size + 1){
//        result.push(arr.slice(i, i + size));

//     }
//     return result
// }
// const q8 = chunkedArray([1, 2, 3, 4, 5], 2);
// console.log(q8)

// 10. First non-repeating element
const arr10 = [2, 3, 4, 2, 3, 5, 4];
const freq10 = arr10.reduce((acc, n) => ((acc[n] = (acc[n] || 0) + 1), acc), {});
const q10 = arr10.find((n) => freq10[n] === 1);
console.log(q10)