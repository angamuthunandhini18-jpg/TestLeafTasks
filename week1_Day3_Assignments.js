

//Assignment 1 - Classroom Assignment: Odd or Even


function isOddOrEven(numbers) {

    if (numbers % 2 === 0) {

        console.log(numbers, ":is Even number ");

    }

    else {

        console.log(numbers, ":is odd number");
    }
}

isOddOrEven(2);
isOddOrEven(4);
isOddOrEven(7);
isOddOrEven(3);



//Assignment 2 - Classroom Assignment: Number Type

function numberType(number) {


    if (number > 0) {

        console.log(number, ": is Positive Number");

    } else if (number < 0) {

        console.log(number, ": is Negative Number");
    }

    else {
        console.log(number, ": is neutral Number");

    }

}


numberType(2);
numberType(-1);
numberType(0);

//Assignment 3 - Classroom Assignment: Conditional Statements


function launchBrowser(browserName) {


    if (browserName === "chrome browser") {

        console.log("Chrome Browser is launched");

    } else if (browserName === "Firefox browser") {

        console.log("Firefox Browser is launched");

    }

    else if (browserName === "safari browser") {

        console.log("Safari Browser is launched");
    }

    else {

        console.log("Other Browser is launched");
    }

}

launchBrowser("chrome browser");
launchBrowser("Firefox browser");
launchBrowser("safari browser");
launchBrowser("other browser");

function runTests(testType) {

    switch (testType) {
        case "smoke":

            console.log("Running smoke Testing");
            break;

        case "sanity":

            console.log("Running sanity Testing");
            break;
        case "regression":

            console.log("Running regression Testing");
            break;

        default:

            console.log("Running smoke Testing");
    }


}

runTests("smoke");
runTests("regression");
runTests("sanity");
runTests("function");
