// Step 1: Declare a global variable
let browser = "Chrome";

// Step 2: Create a function with callback as an argument
function checkBrowserVersion(callback) {

    setTimeout(() => {

        // Step 3: Invoke the callback and pass browser value
        callback(browser);

    }, 2000);

}

// Step 4: Create a callback function
function printBrowserVersion(version) {

    console.log("Browser version using callback:", version);

}

// Step 5: Call the main function and pass callback
checkBrowserVersion(printBrowserVersion);