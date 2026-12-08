import {test ,expect,Locator} from '@playwright/test'

test('Student login scenario using CSS Selector',async({page})=>
{

await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

let emailaddress_Textbox : Locator = page.locator("#email");
await page.waitForTimeout(2000);
await emailaddress_Textbox.fill("sachink@gmail.com");
await page.waitForTimeout(2000);
let Password_Textbox : Locator = page.locator("#password");

await Password_Textbox.fill("test@4523");

let logintopractice_Textbox : Locator = page.locator("button[class='login-btn']");

await logintopractice_Textbox.click();

});
