 import {chromium, test, webkit} from "@playwright/test"

test('Launch Flipkart in WebKit browser',async () => {

    // browser launch

    const webkitBrowser = await webkit.launch({headless:false})

 // Create browser context
    const webkitContext = await webkitBrowser.newContext()

    // Create new page
    const webkitPage = await webkitContext.newPage()

    // Navigate to Flipkart
    await webkitPage.goto('https://www.flipkart.com')

    // Print page title
    const flipkartTitle = await webkitPage.title()
    console.log("Flipkart Page Title:", flipkartTitle)

    // Print current URL
    const flipkartURL = webkitPage.url()
    console.log("Flipkart Page URL:", flipkartURL)

    await webkitPage.waitForTimeout(3000)

    await webkitBrowser.close()

});


test('Launch RedBus in Edge browser',async () => {

 // browser launch
    const edgebrowser = await chromium.launch({
    channel: 'msedge',
    headless: false})
    // Create browser context
    const edgeContext = await edgebrowser.newContext()

    // Create new page
    const edgePage = await edgeContext.newPage()

    //  Navigate to RedBus
    await edgePage.goto('https://www.redbus.in')

    // Print page title
    const redbusTitle = await edgePage.title()
    console.log("Redbus Page Title:", redbusTitle)

        // Print current URL
    const redbusURL = edgePage.url()
    console.log("Redbus Page URL:", redbusURL)

    await edgePage.waitForTimeout(3000)

    await edgebrowser.close()


    

});