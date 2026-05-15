describe("SearchProductsandVerifyCart", ()=>{
    it("should navigate SearchProductsandVerifyCart properly ", async() =>{
    await browser.url("https://automationexercise.com/");
    await browser.maximizeWindow();
    
    const SPandVC = await $('//img[@alt="Website for automation practice"]');
    await SPandVC.waitForDisplayed({timeout:10000})
    await SPandVC.isDisplayed();

    await $('//a[text()=" Products"]').click();
    const AllProduct = await $('//h2[text()="All Products"]');
    await AllProduct.waitForDisplayed({timeout:10000})
    await AllProduct.isDisplayed();

    await $('#search_product').setValue('Colour Blocked Shirt');
    await $('#submit_search').click();
    const SearchProducts = await $('//h2[text()="Searched Products"]');
    await SearchProducts.waitForDisplayed({timeout:10000});
    await SearchProducts.isDisplayed();

    await $('//a[@data-product-id="24"]').click();
    await $('//button[@class="btn btn-success close-modal btn-block"]').click();
    await $('//a[text()=" Cart"]').click();
    const ShoppingCart = await $('//li[text()="Shopping Cart"]');
    await ShoppingCart.waitForDisplayed({timeout:10000});
    await ShoppingCart.isDisplayed();

    await $('//a[@href="/login"]').click();
    await $('//input[@data-qa="login-email"]').setValue('frand@gmail.com');
    await $('//input[@data-qa="login-password"]').setValue(4321);
    await $('//button[@data-qa="login-button"]').click();
    await $('//a[@href="/view_cart"]').click();
    await expect($('.description')).toBeDisplayed();
    await browser.pause(3000);






    })
})