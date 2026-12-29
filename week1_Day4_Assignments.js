

// 1. Global const and function-scoped var 



const browserVersion1 = "Globalchrome1";

function getBrowserVersion1(browser1){

    if(browser1 === "Globalchrome1")
    {

        var blockVersion1 = 200;

        console.log("Inside if Block global:",browserVersion1);  // Accessible because global variable
        console.log("Inside if Block var:",blockVersion1);    // Accessible because "Var" is function scoped
    }

    console.log("Outside if Block global:",browserVersion1);   // Accessible because global variable
    console.log("Outside if Block var:",blockVersion1);     // Accessible because "Var" is function scoped 
}

getBrowserVersion1("Globalchrome1");

console.log("Outside function global:",browserVersion1);   // Accessible because global variable

try {

console.log("Outside  function:",blockVersion1);  // Not Accessible because "Var" is function scoped 

}

catch (error) {


console.log("Error occurred:", error.message);
}
   





//2. Global var and block-scoped const


var browserVersion2 = "Globalchrome2";

function getBrowserVersion2(browser2){

    if(browser2 === "Globalchrome2")
    {

        const blockVersion2 = 200;

        console.log("Inside if Block global:",browserVersion2);    // Accessible because global variable
        console.log("Inside if Block const:",blockVersion2);    // Accessible because "const" is block scoped 
    }

    console.log("Outside if Block global:",browserVersion2);       // Accessible because global variable

    try {
    
    console.log("Outside if Block const:",blockVersion2);       // Not accessible because "const" is block scoped 
    }

    catch (error) {
    console.log("Error occurred:", error.message);
    
    }
    
}

getBrowserVersion2("Globalchrome2");

console.log("Outside function global:",browserVersion2);           // Accessible because global variable



  try {
    
    console.log("Outside function const:",blockVersion2);        // Not accessible because "const" is block scoped 
    }

    catch (error) {
    console.log("Error occurred:", error.message);
    
    }


//3. Global const and block-scoped let

const browserVersion3 = "Globalchrome3";

function getBrowserVersion3(browser3){

    if(browser3 === "Globalchrome3")
    {

        let blockVersion3 = 200;

        console.log("Inside if Block global:",browserVersion3);    // Accessible because global variable

 console.log("Inside if Block let:",blockVersion3);    // Accessible because we are inside the same block.

    
       
    }

     console.log("Outside if Block global:",browserVersion3);    // Accessible because global variable
     



          try {
  console.log("Outside if Block let:",blockVersion3);     // Not accessible because "let" is block scoped 

        }

        catch(error)
        {
console.log("Error occurred:", error.message);

        }
}

getBrowserVersion3("Globalchrome3");

console.log("Outside function global:",browserVersion3);         // Accessible because global variable
 

       try {
  console.log("Outside function let:",blockVersion3);           // Not accessible because "let" is block scoped 

        }

        catch(error)
        {
console.log("Error occurred:", error.message);

        }
