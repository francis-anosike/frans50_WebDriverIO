describe ("automation first learning", ()=> {
it ("should open automation first learning smoothly", async()=> {
await browser.url("https://www.saucedemo.com/");
await expect ($(".login_logo")).toBeDisplayed();
await $("#user-name").setValue("standard_user");
await $("#password").setValue("secret_sauce");
await $("input[class='submit-button btn_action']").click();
await expect ($("//span[text()='Products']")).toBeDisplayed()
})
})