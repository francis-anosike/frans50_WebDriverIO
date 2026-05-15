describe("autoexercise", () => {
    it("should display homepage properly", async() => {
        await browser.url("https://automationexercise.com/");
        
        await expect ($('//img[@src="/static/images/home/logo.png"]')).toBeDisplayed();

        await $('//a[@href="/login"]').click();
        await expect ($('//h2[text()="Login to your account"]')).toBeDisplayed();
        await browser.maximizeWindow();

        await $('//input[@name="name"]').setValue('frand');
        await $('//input[@data-qa="signup-email"]').setValue('frand@gmail.com');
        await $('//button[@data-qa="signup-button"]').click();
        await browser.pause(1000);

        await expect ($('//p[text()="Email Address already exist!"]')).toBeDisplayed();
        await browser.pause(3000);

        

    })
})