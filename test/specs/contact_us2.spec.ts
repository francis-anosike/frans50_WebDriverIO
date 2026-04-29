describe("autoexercise", () => {
    it("should displayed homepage properly", async()=> {
        await browser.url('https://automationexercise.com/)');
        await expect ($('//img[@alt="Website for automation practice"]')).toBeDisplayed();

        await $('//a[@href="/contact_us"]').click();
        await expect ($('//h2[text()="Get In Touch"]')).toBeDisplayed();

        await $('//input[@name="name"]').setValue('frans');
        await $('//input[@name="email"]').setValue('frans@gmail');
        await browser.pause(3000)
        await $('//input[@name="subject"]').setValue('enquiry request');
        await $('#message').setValue('for more information about our service. please email us good,bad and worst');

        const filePath = 'C:\\Users\\frano\\AppData\\Local\\Packages\\5319275A.WhatsAppDesktop_cv1g1gvanyjgm\\LocalState\\sessions\\0483515EB297A5E298E7245232A36286CC3BF6F6\\transfers\\2026-09\\testfile.jpg';
        const remoteFilePath = await browser.uploadFile(filePath);
        const fileInput = await $('input[name="upload_file"]');
        await fileInput.setValue(remoteFilePath);
        await $('input[name="submit"]').click();

        await browser.pause(3000);



    })
})