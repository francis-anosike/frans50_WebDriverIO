describe("Verify_ProductQTY", ()=>{
    it("should displayed Verify_ProductQTY properly", async() =>{
    await browser.url("https://automationexercise.com/");
    await expect($('//img[@alt="Website for automation practice"]')).toBeDisplayed();
    await browser.maximizeWindow();
    await $('//a[@href="/product_details/1"]').click();
    await expect($("//h2[text()='Brands']")).toBeDisplayed();
    //await expect($("//span[text()='Rs. 1500']")).toBeDisplayed();
    //await $('//input[@value="1"]').doubleClick()
    await $('//input[@value="1"]').setValue(4);
    await $('//button[@type="button"]').click();
    await $('//u[text()="View Cart"]').click();
    await expect($('//li[text()="Shopping Cart"]')).toBeDisplayed();
    await browser.pause(5000);




















    })
})