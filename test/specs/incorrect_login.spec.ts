
'describe("autoexercise", () => {
    it("should navigate to homepage properly", async() => {
      
        await browser.url("https://automationexercise.com/");
        await expect ($('//img[@alt="Website for automation practice"]')).toBeDisplayed();

        await $('//a[@href="/login"]').click();
        await expect ($('//h2[text()="Login to your account"]')).toBeDisplayed();
        await browser.maximizeWindow();

        await $('//input[@data-qa="login-email"]'). setValue('fran@gmail.com');
        await $('//input[@data-qa="login-password"]'). setValue('1234');
        await $('//button[@data-qa="login-button"]').click();

        await expect ($('//p[text()="Your email or password is incorrect!"]')). toBeDisplayed();
        await browser.pause(3000);

    })
})