const { test, expect } = require('@playwright/test');

test('Login and add iPhone X to cart', async ({ page }) => {
    // Navigate to login page
    await page.goto('/loginpagePractise/');

    // Login with credentials
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('learning');
    
    // Select user type radio button
    await page.locator('.radiotextsty').filter({ hasText: 'User' }).click();
    
    // Handle the popup modal
    await page.locator('#okayBtn').click();
    
    // Click on Sign In button
    await page.locator('#signInBtn').click();

    // Wait for navigation to complete
    await page.waitForURL('**/angularpractice/shop');
    
    // Find and add iPhone X to cart
    const products = await page.locator('.card-title a');
    const cardElements = await page.locator('.card');
    
    for (let i = 0; i < await products.count(); i++) {
        const productName = await products.nth(i).textContent();
        if (productName.includes('iphone X')) {
            await cardElements.nth(i).locator('button').click();
            break;
        }
    }
    
    // Go to cart by clicking Checkout button
    await page.locator('a.nav-link.btn.btn-primary').click();
    
    // Verify iPhone X is in the cart
    const cartItem = await page.locator('.media-heading').first().textContent();
    expect(cartItem.toLowerCase()).toContain('iphone');
    
    // Verify cart total
    const totalText = await page.locator('td[class="text-right"] h3').textContent();
    const total = parseFloat(totalText.replace('₹. ', '')); // Remove the currency symbol and parse
    expect(total).toBeGreaterThan(0);
});
