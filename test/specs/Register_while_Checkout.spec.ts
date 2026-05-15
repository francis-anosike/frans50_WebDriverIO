describe("Register_while_Checkout", ()=>{
    it("it should display Register_while_Checkout properly", async() =>{
    await browser.url("https://automationexercise.com/");
    await expect($('//img[@alt="Website for automation practice"]')).toBeDisplayed();
    await browser.maximizeWindow();
    await $('//a[@data-product-id="12"]').click();
    await $('//button[@data-dismiss="modal"]').click();
    await $('//a[@href="/view_cart"]').click();
    await expect($('//li[text()="Shopping Cart"]')).toBeDisplayed();
    await $('//a[@class="btn btn-default check_out"]').click();
    await $('//u[text()="Register / Login"]').click();
    await expect($('//h2[text()="New User Signup!"]')).toBeDisplayed();
    await $('//input[@name="name"]').setValue("frand");
    await $('//input[@data-qa="signup-email"]').setValue("frand@gmail.com");
    await $('//button[@data-qa="signup-button"]').click();
    //await expect ($('//b[text()="Enter Account Information"]')).toBeDisplayed();
    //await browser.pause(1000);
    await $('#id_gender1').click();
    await $("#password").setValue(4321);
    await $('#days').selectByVisibleText(5);
    await $('#months').selectByVisibleText('June');
    await $('#years').selectByVisibleText(2012);
    await $('#newsletter').click();
    await $('#optin').click();
    await $('#first_name').setValue('Frand');
    await $('#last_name').setValue('Uch');
    await $('#company').setValue('Astro');
    await $('#address1').setValue('34 mean street');
    await $('#address2').setValue('Avenue clowhall');
    await $('#country').selectByAttribute('Value','Singapore');
    await $('#state').setValue('Glasclow');
    await $('#city').setValue('Luna');
    await $('#zipcode').setValue(343);
    await $('#mobile_number').setValue('0987654321');
    await $('//button[@data-qa="create-account"]').click();
    await browser.pause(2000);
    //await expect ($("//b[text()='Account Created!']")).toBeDisplayed();
    await $('//a[@data-qa="continue-button"]').click();
    await expect($('//a[text()=" Logged in as "]')).toBeDisplayed();
    await $('//a[text()=" Cart"]').click();
    await $('//a[@class="btn btn-default check_out"]').click();
    await expect($("//li[text()='Checkout']")).toBeDisplayed();
    await $('.form-control').setValue('Gift for a speciai person');
    await $('//a[@href="/payment"]').click();
    await browser.pause(2000);
    await $('//input[@data-qa="name-on-card"]').setValue('frand');
    await $('//input[@data-qa="card-number"]').setValue('56789054321')
    await $('//input[@name="cvc"]').setValue('052');
    await $('//input[@data-qa="expiry-month"]').setValue('09');
    await $('//input[@data-qa="expiry-year"]').setValue('April');
    await $('//button[@data-qa="pay-button"]').click();
   // await expect($('//b[text()="Order Placed!"]')).toBeDisplayed();
    await $('//a[text()=" Delete Account"]').click();
    await expect($('//b[text()="Account Deleted!"]')).toBeDisplayed();
    await browser.pause(2000);
    await $('//a[@data-qa="continue-button"]').click();


    

















    })
})