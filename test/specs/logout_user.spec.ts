describe("autoexercise", () =>{
    it("should displayed homepage properly", async() =>{
        await browser.url('https://automationexercise.com/');
        await expect ($('//img[@alt="Website for automation practice"]'));

        await $('//a[@href="/login"]').click();
        await expect ($('//h2[text()="Login to your account"]') ).toBeDisplayed();
        await browser.maximizeWindow();

        await $('//input[@data-qa="login-email"]').setValue('frand@gmail.com');
        await $('//input[@data-qa="login-password"]').setValue('4321');
        await $('//button[@data-qa="login-button"]').click();
        await browser.pause(3000);

        await expect($('//h2[text()="Category"]')).toBeDisplayed();

        await $('//a[@href="/logout"]').click();
        await expect ($('//img[@alt="Website for automation practice"]')).toBeDisplayed();
        await browser.pause(3000);

    })
})