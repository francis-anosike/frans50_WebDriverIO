describe('autoexercise', () => {

it("should navigate to autoexercise properly", async () => {

    await browser.url('https://automationexercise.com/');

    const logo = await $('img[alt="Website for automation practice"]');
    await logo.waitForDisplayed();
    await expect(logo).toBeDisplayed();

    await $('a[href="/login"]').click();

    const signupHeader = await $('//h2[text()="New User Signup!"]');
    await signupHeader.waitForDisplayed();
    await expect(signupHeader).toBeDisplayed();

    await $('input[name="name"]').setValue("frans");

    const email = `frans${Date.now()}@gmail.com`;
    await $('input[data-qa="signup-email"]').setValue(email);

    await $('button[data-qa="signup-button"]').click();

    const accountInfo = await $('//b[text()="Enter Account Information"]');
    await accountInfo.waitForDisplayed();
    await expect(accountInfo).toBeDisplayed();

    await $('label[for="id_gender1"]').click();

    await $('input[type="password"]').setValue("4321");

    await browser.maximizeWindow();
    await browser.pause(3000)

});

});