describe("AddReviewOnProduct", () =>{
    it ("should navigate AddReviewOnProduct properly", async() =>{
    await browser.url("https://automationexercise.com/");
    const logo = await $('//img[@src="/static/images/home/logo.png"]');
    await logo.waitForDisplayed({timeout:10000})
    await logo.isDisplayed();
    await browser.maximizeWindow();

    await $('//a[text()=" Products"]').click();
    const AllProduct = await $('//h2[text()="All Products"]');
    await AllProduct.waitForDisplayed({timeout:10000});
    await AllProduct.isDisplayed();

    await $('//a[@href="/product_details/7"]').click();
    await expect($('//a[@href="#reviews"]')).toBeDisplayed();
    //const Review = await $('//a[@href="#reviews"]');
    //await Review.waitForDisplayed({timeout:2000});
    //await Review.isDisplayed();
    await $('#name').setValue('frand');
    await $('#email').setValue('frand@getMaxListeners.com');
    await $('#review').setValue('Good buy... will surely recommend this product');
    await $('#button-review').click();
    await browser.pause(5000);










})
})