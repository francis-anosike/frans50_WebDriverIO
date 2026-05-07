describe("autoexercise_testcaseVerify", ()=>{
    it ("should navigate to page properly", async() =>{
        await browser.url("https://automationexercise.com/");
        await expect ($('//img[@alt="Website for automation practice"]')).toBeDisplayed();
        await browser.maximizeWindow();
        await $('//a[text()=" Test Cases"]').click();
        await expect ($('//b[text()="Test Cases"]')). toBeDisplayed();
        await $('//u[text()="Test Case 7: Verify Test Cases Page"]').click();
        await browser.pause(5000);


    })
})