import {test,expect,Locator} from '@playwright/test'

test('Automate Catalon Cura practice',async({page})=>{


    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    await page.waitForTimeout(1000);
    
    let makeappointmentButton:Locator = page.locator("//a[@id='btn-make-appointment']");

    await makeappointmentButton.click();
    
 await page.waitForTimeout(3000);

    let usernameTextbox = page.locator("//input[@id='txt-username']");
    let pwdTextbox = page.locator("//input[@id='txt-password']");
    let loginButton = page.locator("//button[@id='btn-login']");
    
   await usernameTextbox.fill("John Doe");
   await pwdTextbox.fill("ThisIsNotAPassword");
   await loginButton.click();
   await page.waitForTimeout(1000);

let makeappointmentlabel = page.locator("//a[@id='btn-make-appointment']");
 await expect( makeappointmentlabel).toHaveText("Make Appointment");

 await page.waitForTimeout(3000);
});