describe("ViewCategoryProducts", ()=>{
    it ("should display ViewCategoryProducts properly", async()=>{
    await browser.url("https://automationexercise.com/");
    await browser.maximizeWindow();
    const logo = await $('//img[@alt="Website for automation practice"]');
    await logo.waitForDisplayed({timeout:10000});
    await logo.isDisplayed();
    await $('//a[@href="#Women"]').click();
    //await $('//a[@href="#Women"').scrollIntoView({ block: 'center' })
    await $('//a[@href="/category_products/1"]').click()
    const WomenProduct = await $('//h2[text()="Women - Dress Products"]');
    await WomenProduct.waitForDisplayed({timeout:10000});
    await WomenProduct.isDisplayed();
    await $('//a[@href="#Men"]').click();
    await $('//a[@href="/category_products/3"]').click();
    const MenProduct = await $('//h2[text()="Men - Tshirts Products"]');
    await MenProduct.waitForDisplayed({timeout:10000})
    await MenProduct.isDisplayed();
    await browser.pause(5000);

    })
})