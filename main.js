// // 1. Arraydagi eng ko‘p takrorlangan elementni topish
// let arr = [3, 7, 3, 2, 3, 7, 7, 8, 7];

// function mostFrequent(arr) {
//   let count = {};
//   let maxElement = arr[0];
//   let maxCount = 1;

//   for (let num of arr) {
//     count[num] = (count[num] || 0) + 1;
//     if (count[num] > maxCount) {
//       maxCount = count[num];
//       maxElement = num;
//     }
//   }

//   return { element: maxElement, count: maxCount };
// }

// console.log("1-masala:", mostFrequent(arr));
// // Output: { element: 7, count: 4 }


// // 2. Arraydagi juft sonlar sonini hisoblash
// function countEvens(numbers) {
//   return numbers.filter(n => n % 2 === 0).length;
// }

// console.log("2-masala:", countEvens([2, 1, 2, 3, 4]));
// // Output: 3


// // 3. Arraydagi faqat bir marta uchragan elementlarni ajratish
// function uniqueElements(arr) {
//   return arr.filter((num, _, a) => a.indexOf(num) === a.lastIndexOf(num));
// }

// console.log("3-masala:", uniqueElements([1, 2, 2, 3, 4, 4, 5]));
// // Output: [1, 3, 5]


// // 4. String ichidagi so‘zlar tartibini teskari qilib qaytarish
// function reverseWords(str) {
//   return str.split(" ").reverse().join(" ");
// }

// console.log("4-masala:", reverseWords("Men JavaScript o‘rganmoqdaman"));
// // Output: "o‘rganmoqdaman JavaScript Men"


// // 5. String faqat raqamlardan iboratligini tekshirish
// function isOnlyDigits(str) {
//   return /^\d+$/.test(str);
// }

// console.log("5-masala:", isOnlyDigits("12345"));  // true
// console.log("5-masala:", isOnlyDigits("12a35"));  // false


// // 6-masala 
// // 6. Array ichidagi so'zlardan faqat “e” harfi ikki martadan kam uchramaydiganlarini qaytaring.
// function filterByE(words) {
//   return words.filter(word => {
//     const countE = (word.match(/e/g) || []).length;
//     return countE >= 2;
//   });
// }

// console.log(filterByE(["elephant", "apple", "tree", "cheese", "banana"]));
// // Output: ["elephant", "tree", "cheese"]


// // 7. Array ichidagi so'zlarni harflari faqat alifbo tartibida o'sganlarini qoldiring.
// function filterAlphabetical(words) {
//   return words.filter(word => {
//     const letters = word.split('');
//     const sorted = [...letters].sort();
//     return letters.join('') === sorted.join('');
//   });
// }

// console.log(filterAlphabetical(["abs", "dog", "xyz", "apple"]));
// // Output: ["abs", "xyz"]


// // 8. toArray va toNumber funksiyalari
// function toArray(num) {
//   return num.toString().split('').map(Number);
// }

// function toNumber(arr) {
//   return Number(arr.join(''));
// }

// console.log(toArray(235)); // [2, 3, 5]
// console.log(toArray(0));   // [0]
// console.log(toNumber([2, 3, 5])); // 235
// console.log(toNumber([0]));       // 0


// // 9. measureDepth - ichma-ich joylashgan massiv chuqurligini topish
// function measureDepth(arr) {
//   if (!Array.isArray(arr)) return 0;
//   if (arr.length === 0) return 1;
//   return 1 + measureDepth(arr[0]);
// }

// console.log(measureDepth([])); // 1
// console.log(measureDepth([[]])); // 2
// console.log(measureDepth([[[]]])); // 3
//         console.log(measureDepth([[[[[[[[[]]]]]]]]])); // 11


// // 10. Berilgan butun sonning raqamlarini ajratib, ularning yig'indisini toping.
// function sumDigits(num) {
//   return num.toString().split('').map(Number).reduce((a, b) => a + b, 0);
// }

// console.log(sumDigits(4567)); // 22
