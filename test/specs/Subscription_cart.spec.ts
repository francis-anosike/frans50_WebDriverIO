describe("Subscription_cart", () =>{
    it("should navigate to Subscription_Cart properly", async() =>{
    await browser.url("https://automationexercise.com/");
    await expect($('//img[@alt="Website for automation practice"]')).toBeDisplayed();
    await browser.maximizeWindow();
    await $('//a[@href="/view_cart"]').click();
    await expect ($('//li[text()="Shopping Cart"]')).toBeDisplayed();
    await $("//h2[text()='Subscription']").scrollIntoView({ block: 'end' })
    await $('//input[@type="email"]').setValue('frand@gmail.com');
    await $('//button[@type="submit"]').click();
    await browser.pause(5000);




    })
})