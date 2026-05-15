describe("add_product2_cart", () =>{
    it ("should display add_product2_cart properly ", async() =>{
    await browser.url("https://automationexercise.com/");
    await expect($('//img[@src="/static/images/home/logo.png"]')).toBeDisplayed();
    await browser.maximizeWindow();
    await $('//a[@href="/products"]').click();
    await $('//a[@data-product-id="1"]').click();
    //await expect($('//h4[@class="modal-title w-100"]')).toBeDisplayed();
    await $('//button[@class="btn btn-success close-modal btn-block"]').click();
    const addCart = await $('//a[@data-product-id="2"]');
    await addCart.waitForClickable();
    await addCart.click();
    await browser.pause(4000);
    await $('//u[text()="View Cart"]').click();
    await expect($('//li[text()="Shopping Cart"]')).toBeDisplayed();
    await browser.pause(5000);

    })
})