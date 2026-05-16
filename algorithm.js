//         Program
// -------------------------
// Input        |   Output
// String str   |  true / false

// 1. Start
// 2. Take input string str
// 3. Remove spaces and punctuation
// 4. Convert string to lowercase
// 5. Compare characters from start and end
// 6. If all match → return true
// 7. Else → return false
// 8. End

function isPalindrome(str) {
    str = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

    for (let i = 0; i < str.length / 2; i++) {
        if (str[i] !== str[str.length - 1 - i]) {
            return false;
        }
    }

    return true;
}

// examples
console.log(isPalindrome("racecar"));        // true
console.log(isPalindrome("Race car"));       // true
console.log(isPalindrome("hello"));          // false
console.log(isPalindrome("A man, a plan, a canal: Panama")); // true