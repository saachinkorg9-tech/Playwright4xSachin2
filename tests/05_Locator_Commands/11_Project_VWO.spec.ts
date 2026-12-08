// Task 1- https://app.wingify.com, enter username,password, click submit.
// Capture the error message and verify.



import {test,expect ,Locator} from '@playwright/test'

test( 'Verify  invalid message',async({page})=>
{


await page.goto("https://app.wingify.com/#/login");
let username:Locator=page.locator("#login-username");
await username.fill("testuser");

let userpwd:Locator=page.locator("#login-password");
await userpwd.fill("testpowd"); 

let singin:Locator=page.locator("#js-login-btn");
await singin.click();

await page.waitForTimeout(3000);

 let error_element = page.locator("#js-notification-box-msg");
    let error_msg_text = await error_element.innerText();
    console.log(error_msg_text);

  // // Assertion - Verify
    expect(error_element).toContainText("Your email, password, IP address or location did not match");
    


}

);
