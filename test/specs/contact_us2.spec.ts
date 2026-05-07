
describe("Autoexercise Contact Us", () =>{
    it("should display autoexercise contact Us properly", async() =>{

    await browser.url("https://automationexercise.com/");
    await expect ($('//img[@alt="Website for automation practice"]')). toBeDisplayed();
    await browser.maximizeWindow();
    
    await ($('//a[text()=" Contact us"]')).click();
    await expect ($('//h2[text()="Contact "]')). toBeDisplayed();
    
    await $('//input[@name="name"]').setValue("frand");
    await $('//input[@name="email"]').setValue("frand@gmail.com");
    await $('//input[@name="subject"]'). setValue("refund request for damage clothes");
    await $('#message').setValue("my refund request for order 987654");
    await browser.pause(3000);
    
    //upload files

    const filepath = await browser.uploadFile("C:/My Projects/WebDriverIO/WebDriverIO_Project_1/file uploads/lasbery_flyers.jpeg");
    await $('//input[@name="upload_file"]').setValue(filepath);
    await $('//input[@name="submit"]').click();
    
   await browser.acceptAlert();
   await expect($('//h2[text()="Get In Touch"]')).toBeDisplayed();
   await $('//a[@class="btn btn-success"]').click();
   await expect ($('//img[@alt="Website for automation practice"]')). toBeDisplayed(); 
   await browser.pause(5000);

   //webdriver code timeStamp
   //await browser.waitUntil(async () => (await $('p#msg').getText()) === 'Done')

   //Godbless code
      // await browser.waitUntil(
      //async () => {
       // try {
         // await browser.acceptAlert();
        //  return true;
      //  } catch (e) {
       //   return false;
       // }
     // },
     // { timeout: 5000 },
   // );



















































    })
})