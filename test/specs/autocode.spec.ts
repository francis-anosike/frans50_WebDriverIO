describe("sauce code intro", ()=> {
    it("should navigate to saucedemo properly", async()=> {
    await browser.url("https://www.saucedemo.com/");
    await expect ($(".login_logo")).toBeDisplayed();
    await $("#user-name").setValue("standard_user");
    await $("#password").setValue ("secret_sauce");
    await $("//input[@data-test='login-button']").click();
    await expect($("//span[text()='Products']")).toBeDisplayed()
    })
})