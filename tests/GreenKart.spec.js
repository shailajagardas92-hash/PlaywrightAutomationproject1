const {test, expect} = require('@playwright/test');

test('Adding vegetables to cart', async({browser}) =>
{
    const context= await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/");
    await page.getByPlaceholder('Search for Vegetables and Fruits').pressSequentially('Cuc',{delay:150});
    const search=await page.locator('.search-button').click();
    const product=await page.getByText('Cucumber - 1 Kg').textContent();
    for(let i=0;i=product;i++)
    {
        
        if(product =='Cucumber - 1 Kg')
            await page.locator('button').filter({ hasText: 'ADD TO CART' }).click();
        break;
    }
      
    await page.locator("img[alt='Cart']").click();
    await page.getByRole("button",{name:'PROCEED TO CHECKOUT'}).click();
    expect(await page.getByText('Cucumber - 1 Kg')).toHaveText('Cucumber - 1 Kg');
    await page.locator(".promoCode").fill("rahulshettyacademy");
    await page.locator(".promoBtn").click();
    await page.locator('button').filter({hasText:'Place Order'}).click();
    await page.locator("select").selectOption("India");
    await page.locator('.chkAgree').check();
    await page.getByRole('button',{name:'Proceed'}).click();
    const ordersummary=await page.locator("//span[contains(text(),'Thank you, your order has been placed successfully')]");
    await expect(ordersummary).toBeVisible();
    console.log(ordersummary);
});

test.only('Addinf vegs in cart', async ({browser})=>
{
    const context= await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/");
    await page.getByPlaceholder('Search for Vegetables and Fruits').pressSequentially('be',{delay:150});
    const search=await page.locator('.search-button').click();
    const product=await page.getByText('Cucumber - 1 Kg').textContent();
    for(let i=0;i=product;i++)
    {
        
        if(product =='Cucumber - 1 Kg')
            await page.locator('button').filter({ hasText: 'ADD TO CART' }).first().click();
        break;
    }
      
    await page.locator("img[alt='Cart']").click();
    await page.getByRole("button",{name:'PROCEED TO CHECKOUT'}).click();
    await expect(page.getByText('Cucumber - 1 Kg')).toHaveText('Cucumber - 1 Kg');
    await page.locator(".promoCode").fill("rahulshettyacademy");
    await page.locator(".promoBtn").click();
    await page.locator('button').filter({hasText:'Place Order'}).click();
    await page.locator("select").selectOption("India");
    await page.locator('.chkAgree').check();
    await page.getByRole('button',{name:'Proceed'}).click();
    const ordersummary=await page.locator("//span[contains(text(),'Thank you, your order has been placed successfully')]");
    await expect(ordersummary).toBeVisible();
    console.log(ordersummary);
});