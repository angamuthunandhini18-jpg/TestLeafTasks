

//Assignment 1 - Classroom Assignment: Odd or Even


function isOddOrEven(numbers){

    if(numbers%2==0){

        console.log("Even");

    }

    else{

        console.log("odd");
    }
}

isOddOrEven(2);
isOddOrEven(4);
isOddOrEven(7);
isOddOrEven(3);



//Assignment 2 - Classroom Assignment: Number Type

function numberType(number){

    number=2;
    number=-1;
    number=0;


    if(number>0){

console.log("Positive Number");

    }else if(number<0){

    console.log("Negative Number");    
} 

else

    {
console.log("neutral Number"); 

    }

}


numberType();

//Assignment 3 - Classroom Assignment: Conditional Statements


function launchBrowser(browserName){


    if(browserName==="chrome"){

console.log("Chrome Browser");

    }else{

    console.log("Firefox Browser");    
}

}

launchBrowser("chrome");

function runTests(testType)

{

    switch(testType)

    {
case "smoke":

console.log("Running smoke Testing");
break;

case "sanity":

console.log("Running sanity Testing");
break;
case "regression":

console.log("Running regression Testing");
break;

default :

console.log("Running smoke Testing");
    }


}

runTests("sanity");
