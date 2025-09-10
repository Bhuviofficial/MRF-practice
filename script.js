//map using arrow function
// [mangoe, orange, apple] add the word S to end of each string.

const arr1=["mangoe" , "orange", "apple"]
function fruits(element){
    return element+ "s";
}
const result1=arr1.map(fruits)
console.log(result1);


//filter

//[10,11,12,89,35,156,199,25,32,87] Find the numbers which are greater than 80 from given array.

const arr2 = [10,11,12,89,35,156,199,25,32,87]
const result2 = arr2.filter((ele)=>ele>80);
console.log(result2);

//reduce
//[10,12,15,16,8,11] Find the largest/ greates number in an array. 

const num = [10,12,15,16,8,11]
const largest = num.reduce((max,num)=> {
    return num>max?num:max;
},0)
console.log(largest);


