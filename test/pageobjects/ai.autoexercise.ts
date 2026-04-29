class SignupPage {
    // home page elements
    get homeLogo() {
        return $('//img[@alt="Website for automation practice"]')
    }

    get loginLink() {
        return $("//a[@href='/login']")
    }

    // Signup form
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

    // account information form
    get enterAccountInfoHeading() {
        return $("//b[text()='Enter Account Information']")
    }

    get genderMaleInfoRadio() {
        return $('#id_gender1')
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

    get optionsInput() {
        return $('#optin')
    }

    // Address Information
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

    get zipcodeInput() {
        return $('#zipcode')
    }

    get mobileInput() {
        return $('#mobile_number')
    }

    get createAccountInfo() {
        return $('//button[@data-qa="create-account"]')
    }

    // Actions
    async open() {
        await browser.url('https://automationexercise.com/');
        await browser.maximizeWindow();
    }

    async clickLoginBu() {
        await this.loginLink.click();
    }

    async fillupSignupform(name: string, email: string) {
        await this.signupNameInput.setValue(name);
        await this.signupEmailinput.setValue(email);
        await this.signupButton.click();
    }

    async accountinformationform() {
        await expect(this.enterAccountInfoHeading).toBeDisplayed();
    }

    async genderMaleInfo() {
        await this.genderMaleInfoRadio.click();
        await this.passwordInput.setValue('4321');
        await this.daysInput.selectByVisibleText('5');
        await this.monthInput.selectByAttribute('value', '6');
        await this.yearsInput.selectByIndex(7);
        await this.optionsInput.click();
    }

    async accountinfoform(
        firstName: string,
        lastName: string,
        company: string,
        addressone: string,
        addresstwo: string,
        country: number,
        state: string,
        city: string,
        zipcode: string,
        mobile: string
    ) {
        await this.firstnameInput.setValue(firstName);
        await this.lastnameInput.setValue(lastName);
        await this.companyInput.setValue(company);
        await this.addressoneInput.setValue(addressone);
        await this.addresstwoInput.setValue(addresstwo);
        await this.countryInput.selectByIndex(country);
        await this.stateInput.setValue(state);
        await this.cityInput.setValue(city);
        await this.zipcodeInput.setValue(zipcode);
        await this.mobileInput.setValue(mobile);
    }

    async createAccountInput() {
        await this.createAccountInfo.scrollIntoView();
        await this.createAccountInfo.waitForClickable({ timeout: 5000 });
        await this.createAccountInfo.click();
    }
}

export default new SignupPage();