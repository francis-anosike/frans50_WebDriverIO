describe('automationexercise', () => {

    it('should navigate to automationexercise properly', async () => {

        await browser.url('https://automationexercise.com/');

        const logo = await ($('//img[@alt="Website for automation practice"]'));
        await logo.waitForDisplayed();
        await (logo).isDisplayed();

        await $('//a[@href="/login"]').click();

        const NewUserSignup = await ($('//h2[text()="New User Signup!"]'));
        await NewUserSignup.waitForDisplayed();
        await NewUserSignup.isDisplayed();

        await $('//input[@name="name"]'). setValue ('frano');
        
        const email = `frans${Math.floor(Math.random())}@gmail.com`;
        console.log(`Generated email: ${email}`);
        await $('//input[@data-qa="signup-email"]'). setValue (email);
        await $('//button[@data-qa="signup-button"]'). click();
        await browser.pause(6000);
        await browser.maximizeWindow();

        const AccountInformation = await ($('//b[text()="Enter Account Information"]'));
        await (AccountInformation). waitForDisplayed();
        await (AccountInformation). isDisplayed();
        
        const chars = await ('abcdefghijklmnopqrstuvwxyz0123456789');
        await $('#id_gender1'). click();
        await $('#password'). setValue(chars)
         await browser.pause(3000);

        await $('#days'). selectByVisibleText('5');
        await $('#months'). selectByVisibleText('May');
        await $('#years'). selectByVisibleText('2010');

        await $('#newsletter'). click();
        await $('#optin'). click();

        const AddressInformation = await $('//b[text()="Address Information"]');
        await (AddressInformation). waitForDisplayed();
        await (AddressInformation). isDisplayed();

        await $('#first_name'). setValue('Frano');
        await $('#last_name'). setValue('Nos');
        await $('#company'). setValue('Rockets');
        await $('#address1'). setValue('Alderberry,44b');
        await $('#address2'). setValue('Rockets Avenue');
        await $('#country'). selectByVisibleText('New Zealand');
        await $('#state'). setValue('RiverLand');
        await $('#city'). setValue('OakView');
        await $('#zipcode'). setValue('+43');
        await $('#mobile_number'). setValue('07035678924');

        await browser.pause(3000);

        await $('//button[@data-qa="create-account"]'). click();
    })
})