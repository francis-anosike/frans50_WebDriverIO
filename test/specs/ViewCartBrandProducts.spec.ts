describe("ViewCartBrandProducts", ()=>{
    it ("should navigate View&CartBrandProducts properly", async() =>{
    await browser.url("https://automationexercise.com/")
    const logo = await $('//img[@src="/static/images/home/logo.png"]')
    await logo.waitForDisplayed({timeout:10000});
    await logo.isDisplayed();
    await browser.maximizeWindow()
    await $('//a[@href="/products"]').click();
    await $('//a[@href="/brand_products/H&M"]').click();
    
    const HMProducts = await $('//h2[text()="Brand - H&M Products"]');
    await HMProducts.waitForDisplayed({timeout:10000})
    await HMProducts.isDisplayed();
    await $('//a[@href="/brand_products/Allen Solly Junior"]').click();

    const ALLENSOLLY = await $('//h2[text()="Brand - Allen Solly Junior Products"]');
    await ALLENSOLLY.waitForDisplayed({timeout:10000});
    await ALLENSOLLY.isDisplayed();
    await browser.pause(2000);
    
    })
})