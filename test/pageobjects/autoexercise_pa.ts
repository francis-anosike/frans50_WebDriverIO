class SignUpPage {
    // Auto Exerecise home Page Capture
    
    get homeLogo(){
    return $('//img[@alt="Website for automation practice"]')
    }

    get loginLink(){
    return $("//a[@href='/login']")
    }

    // Signup form

    get NewUserSignup(){
    return $("//h2[text()='New User Signup!']")
    }

    get InputName(){
    return $("//input[@name='name']")
    }

    get Inputsignupemail(){
    return $("//input[@data-qa='signup-email']")
    }

    get Inputsignupbutton(){
    return $("//button[@data-qa='signup-button']")
    }

    // Fill Account Information Form
   
    get enterAccountIformation(){
    return $("//b[text()='Enter Account Information']")
    }

    get gender1(){
    return $('#id_gender1')
    }

    get name(){
    return $("//input[@data-qa='name']")
    }

    get password(){
    return $('#password')
    }

    get days(){
    return $('#days')
    }

    get months(){
    return $('#months')
    }

    get years(){
    return $('#years')
    }

    get newsletter(){
    return $('#newsletter')
    }

    get optin(){
    return $('#optin')
    }

    //Address Information

    get addressInformation(){
    return $('//b[text()="Address Information"]')
    }

    get firstnameInput(){
    return $('#first_name')
    }

    get lastnameInput(){
    return $('#last_name')
    }

    get companyInput(){
    return $('#company')
    }

    get address1Input(){
    return $('#address1')
    }

    get address2Input(){
    return $('#address2')
    }

    get countryInput(){
    return $('#country')
    }

    get stateInput(){
    return $('#state')
    }

    get cityInput(){
    return $('#city')
    }

    get zipcodeInput(){
    return $('#zipcode')
    }

    get mobileNumberInput(){
    return $('#mobile_number')
    }

    get createAccount(){
    return $('//button[@data-qa="create-account"]')
    }


    ///Page Actions to be Taken

    async open(){
    await browser.url('https://automationexercise.com/');
    await browser.maximizeWindow();
    }

    async Loginlink(){
    await this.loginLink.click()
    }

    async VerifyNewUserSignup(){
    await expect (this.NewUserSignup).toBeDisplayed()
    }

    async SignUpFormDisplay (name: string, email: string){
        await this.InputName.setValue(name)
        await this.Inputsignupemail.setValue(email)
        await this.Inputsignupbutton.click();
    }


    async VerifyccountInformationForm(){
    await expect (this.enterAccountIformation).toBeDisplayed()
    }

    async FillAccountInformationForm(){
    await this.gender1.click()
    await this.name.setValue("frand")
    await this.password.setValue("4321")
    await this.days.selectByVisibleText("5")
    await this.months.selectByVisibleText("June")
    await this.years.selectByVisibleText("2011")
    await this.newsletter.click()
    await this.optin.click()
    }

async AddressInformationform (
    firstname: string,
    lastname: string,
    company: string,
    address1: string,
    address2: string,
    country: string,
    state: string,
    city: string,
    zipcode: number,
    mobilephone: number,
    )

    {
    await this.firstnameInput.setValue(firstname);
    await this.lastnameInput.setValue(lastname);
    await this.companyInput.setValue(company);
    await this.address1Input.setValue(address1);
    await this.address2Input.setValue(address2);
    await this.countryInput.selectByVisibleText(country);
    await this.stateInput.setValue(state);
    await this.cityInput.setValue(city);
    await this.zipcodeInput.setValue(zipcode);
    await this.mobileNumberInput.setValue(mobilephone);

    }

    async createAccountInput(){
    
    await this.createAccount.scrollIntoView();
    await this.createAccount.waitForClickable({timeout: 3000});
    await this.createAccount.click();
    }

}

export default new SignUpPage();

