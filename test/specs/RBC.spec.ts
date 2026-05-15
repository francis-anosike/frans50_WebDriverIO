describe ("RBC", () =>{
    it ("shouled display RBC properly", async() =>{
    await browser.url("https://automationexercise.com/");
    await expect ($('//img[@alt="Website for automation practice"]')).toBeDisplayed();
    await browser.maximizeWindow();
    await $('//a[@href="/login"]').click();
    await $('//input[@name="name"]').setValue('frand');
    await $('//input[@data-qa="signup-email"]').setValue('frand@gmail.com');
    await $('//button[@data-qa="signup-button"]').click();
    //await expect($('//b[text()="Enter Account Information"]')).toBeDisplayed();
    await $('#id_gender1').click();
    await $('#password').setValue(4321);
    await $('#days').selectByVisibleText(6);
    await $('#months').selectByVisibleText('August'),
    await $('#years').selectByVisibleText(2010);
    await $('#newsletter').click();
    await $('#optin').click();
    await $('#first_name').setValue('frand');
    await $('#last_name').setValue('Nos');
    await $('#company').setValue('Onyem');
    await $('#address1').setValue('Lugbe');
    await $('#address2').setValue('Rose');
    await $('#country').selectByAttribute('Value', 'Canada');
    await $('#state').setValue('chester');
    await $('#city').setValue('Dawn');
    await $('#zipcode').setValue(834);
    await $('#mobile_number').setValue(7654321);
    await $('//button[@data-qa="create-account"]').click();
    await $('//a[@data-qa="continue-button"]').click();
    await expect($('//a[text()=" Logged in as "]')).toBeDisplayed();
    await $('//a[@data-product-id="8"]').click();
    await $('//button[@class="btn btn-success close-modal btn-block"]').click();
    await $('//a[text()=" Cart"]').click();
    await expect ($('//li[text()="Shopping Cart"]')).toBeDisplayed();
    await browser.pause(2000);
    await $('//a[@class="btn btn-default check_out"]').click();
    await expect($('//li[text()="Checkout"]')).toBeDisplayed();
    await $('//textarea[@name="message"]').setValue('winter greetings love!');
    await $('//a[@class="btn btn-default check_out"]').click();
    await browser.pause(2000);
    await $('//input[@name="name_on_card"]').setValue('Frand');
    await $('//input[@data-qa="card-number"]').setValue(8765432109);
    await $('//input[@data-qa="cvc"]').setValue('098');
    await $('//input[@data-qa="expiry-month"]').setValue('12');
    await $('//input[@data-qa="expiry-year"]').setValue('2030');
    await $('//button[@data-qa="pay-button"]').click();
    await expect($('//b[text()="Order Placed!"]')).toBeDisplayed();
    await $('//a[text()=" Delete Account"]').click();
    await $('//a[@data-qa="continue-button"]').click()
    await browser.pause(3000);

        
    })
})