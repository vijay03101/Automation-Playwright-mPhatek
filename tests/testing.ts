import { chromium, Browser } from 'playwright';

async function run() {

    const browser = await chromium.launch({ headless: false, slowMo: 500 });

    const context = await browser.newContext();

    const page = await context.newPage();


    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');



    await console.log("titile of thi page  = " + await page.title());


    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');

    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');

    await page.getByRole('button', { name: 'Login' }).click();
   


    await page.waitForTimeout(5000);


    await browser.close();

}

run();