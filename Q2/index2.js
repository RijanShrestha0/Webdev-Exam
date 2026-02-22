// Write JavaScript function to print: 
// Pyramid Pattern 
// Example: 
//     * 
//    *** 
//   ***** 
//  ******* 
// *********

function pyramid(rows) {
    for (let i = 1; i <= rows; i++) {

        let pattern = "";

        for (let space = 1; space <= rows - i; space++) {
            pattern += " ";
        }

        for (let star = 1; star <= (2 * i - 1); star++) {
            pattern += "*";
        }

        console.log(pattern);
    }
}

pyramid(5);