
// 1 Use push() to add elements into an array


let array = [10,"assignment",15]
array.push("week2","day1");
console.log(array);

// 2 Use pop() to remove the last element

let array1 = [11,"assignment1",16]
array1.pop();
console.log(array1);

// 3 Use shift() to remove the first element

let array2 = [12,"assignment2",17,18]
array2.shift();
console.log(array2);

// 4 Use unshift() to add an element at the beginning

let array3 = [13,"assignment3",18,19]
array3.unshift("unshift",2);
console.log(array3);

// 5 Use includes() to check whether an element exists

let array4 = [14,"assignment4",19,20]
console.log(array4.includes(20));

// 6 Use indexOf() to find the position of an element

let array5 = [15,"assignment5",20,21]
console.log(array5.indexOf("assignment5"));

// 7 Use join() to convert array into string

let array6 = ["check","assignment6","string"]
console.log(array6.join("-"));

// 8 Use reverse() to reverse the array

let array7 = ["check1","assignment7","string1"]
console.log(array7.reverse());

// 9 Use sort() to sort the array

let array8 = [10,4,21,6]

// Descending order 
console.log(array8.sort((a,b) => b-a));

// ascending order 

console.log(array8.sort((a,b) => a-b));



// Home Assignment - Sum of Array Elements

let numbers = [10, 20, 30, 40, 50];

// Declare a variable to store the sum
let sum = 0;

// Iterate through the array
for (let i = 0; i < numbers.length; i++) {

    sum += numbers[i];

}

// Print the final sum
console.log("Total Sum:", sum);


// Home Assignment - String
// Program 1 - Length of Last Word

let s = " fly me to the moon ";

let words = s.trim().split(" ");

let lastWord = words[words.length - 1];

let length = lastWord.length;

console.log("Last Word:", lastWord);
console.log("Length of Last Word:", length);





// Classroom Assignment - Strings in JS
// Reverse a String and Check Palindrome

function checkPalindrome(str) {

    // Step 1: Convert string into characters
    let characters = str.split("");

    // Step 2: Declare an empty string
    let reverse = "";

    // Step 3: Iterate through the characters in reverse direction
    for (let i = characters.length - 1; i >= 0; i--) {

        // Step 4: Concatenate the characters
        reverse = reverse + characters[i];

    }

    // Step 5: Print the original and reversed strings
    console.log("Original String:", str);
    console.log("Reversed String:", reverse);

    // Step 6: Check whether the string is a palindrome
   if (str === reverse) {
    return true;
}
else {
    return false;
}
}

// Test the function with different strings
console.log(checkPalindrome("madam"));
console.log(checkPalindrome("hello"));
console.log(checkPalindrome("level"));
console.log(checkPalindrome("radar"));
console.log(checkPalindrome("JavaScript"));
