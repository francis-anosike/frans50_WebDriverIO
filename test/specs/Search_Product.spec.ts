describe("autoexercise_search_Product", () =>{
    it("should navigate to page properly", async() =>{
    await browser.url('https://automationexercise.com/');
    await expect ($('//img[@alt="Website for automation practice"]')).toBeDisplayed();
    await browser.maximizeWindow();
    await $('//a[text()=" Products"]').click();
    await expect ($('//h2[text()="All Products"]')).toBeDisplayed();
    await $("//input[@name='search']").setValue("Winter Top");
    await $("//button[@type='button']").click();
    await expect ($("//h2[text()='Searched Products']")).toBeDisplayed();
    await $('//a[@href="/product_details/5"]').click();
    await expect($('//img[@src="/get_product_picture/5"]')).toBeDisplayed();
    await $('//button[@type="button"]').click();
    await browser.pause(5000)
    await $('//button[@data-dismiss="modal"]').click();
    await browser.pause(3000);












    }) 
})