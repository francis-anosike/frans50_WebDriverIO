describe("RemoveProductsFromCarts", ()=>{
    it("should displayed RemoveProductsFromCarts properly", async()=>{
    await browser.url("https://automationexercise.com/");
    const logo = await $('//img[@src="/static/images/home/logo.png"]');
    await logo.waitForDisplayed({timeout:10000 });
    await logo.isDisplayed();
    await browser.maximizeWindow();
    await $('//a[@data-product-id="13"]').click();
    await $('//button[@class="btn btn-success close-modal btn-block"]').click();
    await $('//a[text()=" Cart"]').click();
    const ShoppingCart = await $('//li[text()="Shopping Cart"]');
    await ShoppingCart.waitForDisplayed({timeout:10000});
    await ShoppingCart.isDisplayed();
    await $('.cart_quantity_delete').click();
    await expect($('//b[text()="Cart is empty!"]')).toBeDisplayed();
    await browser.pause(5000);






























    })
   
})