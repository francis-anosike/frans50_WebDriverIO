describe("autoexercise_Verify_subscription", () =>{
    it("should naviagate to page properly", async() =>{
    await browser.url("https://automationexercise.com/");
    await expect ($('//img[@alt="Website for automation practice"]')).toBeDisplayed();
    await browser.maximizeWindow();
    
    await $("//h2[text()='Subscription']").scrollIntoView({ block: 'end' })
    await $('//input[@type="email"]').setValue("frand@gmail.com");
    await $('#subscribe').click();
    await browser.pause(5000);

    })
})