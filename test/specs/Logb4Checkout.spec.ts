describe("Logb4Checkout", () =>{
    it("should navigate Logb4Checkout properly", async()=>{
    await browser.url("https://automationexercise.com/");
    const logo = await $('img[src="/static/images/home/logo.png"]');
    await logo.waitForDisplayed({ timeout: 10000 });
    await expect(logo).toBeDisplayed();
    //await browser.url("https://automationexercise.com/");
    //await expect($('//img[@src="/static/images/home/logo.png"]')).toBeDisplayed();
    await browser.maximizeWindow();
    await $('//a[text()=" Signup / Login"]').click();
    await $('//input[@data-qa="signup-name"]').setValue('frand');
    await $('//input[@data-qa="signup-email"]').setValue('frand@gmail.com');
    await $('//button[@data-qa="signup-button"]').click();
    await expect($('//b[text()="Enter Account Information"]')).toBeDisplayed();
    await browser.pause(2000);
    await $('#id_gender1').click();
    await $('#password').setValue(4321);
    await $('#days').selectByIndex(7);
    await $('#months').selectByVisibleText('October');
    await $('#years').selectByVisibleText('2019');
    await $('#newsletter').click();
    await $('#optin').click();
    //await browser.pause(3000);
    await $('#first_name').setValue('frand');
    await $('#last_name').setValue('anos');
    await $('#company').setValue('ironic');
    await $('#address1').setValue('solicstar');
    await $('#address2').setValue('aso rock');
    await $('#country').selectByVisibleText('United States');
    await $('#state').setValue('Cali');
    await $('#city').setValue('palmers');
    await $('#country').setValue('Canada');
    await $('#zipcode').setValue(343);
    await $('#mobile_number').setValue('08033271270');
    await $('//button[@data-qa="create-account"]').click();
    await $('//a[@data-qa="continue-button"]').click();
    await $('//a[text()=" Logout"]').click();
    await $('//input[@data-qa="login-email"]').setValue('frand');
    await $('//input[@data-qa="login-password"]').setValue(4321);
    await $('//input[@data-qa="login-password"]').click();
    await $('//a[@data-product-id="7"]').click();
    await $('//button[@class="btn btn-success close-modal btn-block"]').click();
    await $('//a[text()=" Cart"]').click();
    await $('//a[@class="btn btn-default check_out"]').click();
    await expect($('//li[text()="Checkout"]')).toBeDisplayed();
    await $('//textarea[@name="message"]').setValue('just right for you Love!');
    await $('//a[@class="btn btn-default check_out"]').click();
    await $('//input[@name="name_on_card"]').setValue('frand anos');
    await $('//input[@data-qa="card-number"]').setValue(5678901234);
    await $('//input[@data-qa="cvc"]').setValue(456);
    await $('//input[@data-qa="expiry-month"]').setValue('09');
    await $('//input[@data-qa="expiry-year"]').setValue(2029);
    await $('//button[@data-qa="pay-button"]').click();
    await expect($('//b[text()="Order Placed!"]')).toBeDisplayed();
    await $('//a[text()=" Delete Account"]').click();
    await $('//a[@data-qa="continue-button"]').click();
    await browser.pause(2000);



    })
})