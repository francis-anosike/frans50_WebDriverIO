class SignupPage {
    // home page elements
    get homeLogo() {
        return $('//img[@alt="Website for automation practice"]')
    }
    get loginLink() {
        return $("//a[@href='/login']")
    }
    // Signupform
    get NewUserSignupHeading() {
        return $("//h2[text()='New User Signup!']")
    }
    get signupNameInput() {
        return $("//input[@name='name']")
    }
    get signupEmailinput() {
        return $("//input[@data-qa='signup-email']")
    }
    get signupButton() {
        return $("//button[@data-qa='signup-button']")
    }
    
    //account information form
    get enterAccountInfoHeading() {
        return $("//b[text()='Enter Account Information']")
    }
    get genderMaleInfoRadio() {
        return $('#id_gender1')
    }
    get genderFemaleRadio() {
        return $('#id_gender2')
    }
    get nameInput() {
        return  $("//input[@data-qa='name']")
    }
    get passwordInput() {
        return $('#password')
    }
    get daysInput() {
        return $('#days')
    }
    get monthInput() {
        return $('#months')
    }
    get yearsInput() {
        return $('#years')
    }
    get newletterInput() {
        return $('#newsletter')
    }
    get optionsInput() {
        return $('#optin')
    }
    // AddressInformation
    
    get firstnameInput() {
        return $('#first_name')
    }
    get lastnameInput() {
        return $('#last_name')
    }
    get companyInput() {
        return $('#company')
    }
    get addressoneInput() {
        return $('#address1')
    }
    get addresstwoInput() {
        return $('#address2')
    }
    get countryInput() {
        return $('#country')
    }
    get stateInput() {
        return $('#state')
    }
    get cityInput() {
        return $('#city')
    }
    get zipcode() {
        return $('#zipcode')
    }
    get mobileInput() {
        return $('#mobile_number')
    }
    get createAccountInput() {
        return $('//button[@data-qa="create-account"]')
    }
    /// page actions


    async open() {
        await browser.url('https://automationexercise.com/');
        await browser.maximizeWindow();
    }

    async clickLoginBu() {
        await this.loginLink.click();
    }

    async fillupSignupform(name: string, email: string) {
        await this.signupNameInput. setValue(name)
        await this.signupEmailinput. setValue(email)
        await this.signupButton. click();
    }

    async accountinformationform() {
        await expect (this.enterAccountInfoHeading). toBeDisplayed();
    }
async genderMaleInfo() {
    await this.genderMaleInfoRadio. click();
    await this.nameInput.setValue('name');
    await this.passwordInput.setValue('4321');
    await this.daysInput.selectByVisibleText('5');
    await this.monthInput.selectByAttribute('value', ,/' )


}



}
export default new SignupPage ()