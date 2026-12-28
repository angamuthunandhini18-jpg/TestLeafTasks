

// 1. Global const and function-scoped var 




/*const browserVersion1="Globalchrome1"

function getBrowserVersion1(browser1){

    if(browser1==="Globalchrome1")
    {

        var browserVersion11=200;

        console.log("Inside if Block global:",browserVersion1);  // Accessible becuase global variable
        console.log("Inside if Block var:",browserVersion11);    // Accessible Beacuse "Var" function scoped variable
    }

    console.log("Outside if Block global:",browserVersion1);   // Accessible becuase global variable
    console.log("Outside if Block var:",browserVersion11);     // Accessible Beacuse "Var" function scoped variable
}

getBrowserVersion1("Globalchrome1");

console.log("Outside function global:",browserVersion1);   // Accessible becuase global variable
console.log("Outside  function:",browserVersion11);*/      // Not Accessible Beacuse "Var" function scoped variable





//2. Global var and block-scoped const


/*var browserVersion2="Globalchrome2"

function getBrowserVersion2(browser2){

    if(browser2==="Globalchrome2")
    {

        const browserVersion22=200;

        console.log("Inside if Block global:",browserVersion2);    // Accessible becuase global variable
        console.log("Inside if Block const:",browserVersion22);    // Accessible Beacuse "const" block scoped variable
    }

    console.log("Outside if Block global:",browserVersion2);       // Accessible becuase global variable
    console.log("Outside if Block const:",browserVersion22);       // Not accessible Beacuse "const" block scoped variable
}

getBrowserVersion2("Globalchrome2");

console.log("Outside function global:",browserVersion2);           // Accessible becuase global variable
console.log("Outside function const:",browserVersion22);*/         // Not accessible Beacuse "const" block scoped variable


//Global const and block-scoped let

const browserVersion3="Globalchrome3"

function getBrowserVersion3(browser3){

    if(browser3==="Globalchrome3")
    {

        let browserVersion33=200;

        console.log("Inside if Block let:",browserVersion3);    // Accessible becuase global variable
        console.log("Inside if Block let:",browserVersion33);   // Accessible Beacuse "let" block scoped variable
    }

     console.log("Outside if Block global:",browserVersion3);    // Accessible becuase global variable
      console.log("Outside if Block let:",browserVersion33);     // Not accessible Beacuse "let" block scoped variable
}

getBrowserVersion3("Globalchrome3");

console.log("Outside function global:",browserVersion3);         // Accessible becuase global variable
 console.log("Outside function let:",browserVersion33);           // Not accessible Beacuse "let" block scoped variable