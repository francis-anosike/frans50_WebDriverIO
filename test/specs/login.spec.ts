describe ("automationexercise", () => {
    it("should navigate to automationexercise properly", async () => {
        await browser.url("https://automationexercise.com/");
        await expect ($("//img[@alt='Website for automation practice']")).toBeDisplayed();
        
        await $('//a[@href="/login"]').click();
        
        await expect ($('//h2[text()="Login to your account"]')).toBeDisplayed();
        await browser.maximizeWindow();
        
        await $('//input[@data-qa="login-email"]').setValue('frans@gmail.com');
        await $('//input[@name="password"]').setValue('4321');
        await $('//button[@data-qa="login-button"]').click();
        await browser.pause(3000);

        await expect ($('//h2[text()="Category"]')).toBeDisplayed();
        
        await browser.pause(3000);

        await $('//a[@href="/delete_account"]').click();
        await expect ($('//b[text()="Account Deleted!"]')).toBeDisplayed();
        await browser.pause(3000);




    })
})