describe("autoexercise_VerifyProduct", () =>{
    it("should navigate on VerifyProduct Properly", async() => {
    await browser.url("https://automationexercise.com/");
    await expect ($('//img[@src="/static/images/home/logo.png"]')).toBeDisplayed();
    await browser.maximizeWindow();

    await $('//a[@href="/products"]').click(),
    await expect ($('//h2[text()="All Products"]')).toBeDisplayed();
    await $('//a[@href="/product_details/1"]').click();
    await expect ($('//img[@src="/get_product_picture/1"]')).toBeDisplayed();
    await browser.pause(5000);

})
})