import SignUpPage from "../pageobjects/autoexercise_pa.ts";

describe('autoexercise', () => {
    it("should navigate to autoexercise properly", async () => {
    await SignUpPage.open();
    await SignUpPage.Loginlink();
    await SignUpPage.VerifyNewUserSignup();
    await SignUpPage.SignUpFormDisplay("frand", "frand@gmail.com");
    await SignUpPage.VerifyccountInformationForm();
    await SignUpPage.FillAccountInformationForm();
    await SignUpPage.AddressInformationform("frans","anos", "westcroft", "mockview road", "louis terrence", "Canada","rocsea","buckland_city",414, 4703676290);
    await SignUpPage.createAccountInput();
    await browser.pause(2000);
        
    })
})