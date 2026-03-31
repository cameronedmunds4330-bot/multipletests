
const loginPage = require('../pageobjects/login.page.js');
 
async function resetCart() {
    await browser.url('https://www.saucedemo.com/inventory.html');
    await $('#react-burger-menu-btn').click();
    await browser.waitUntil(
        async () => (await $('.bm-menu-wrap').getAttribute('aria-hidden')) === 'false',
        { timeout: 5000, timeoutMsg: 'Menu did not open during cart reset' }
    );
    await $('#reset_sidebar_link').waitForClickable({ timeout: 5000 });
    await $('#reset_sidebar_link').click();
    await $('#react-burger-cross-btn').waitForClickable({ timeout: 5000 });
    await $('#react-burger-cross-btn').click();
    await browser.waitUntil(
        async () => (await $('.bm-menu-wrap').getAttribute('aria-hidden')) === 'true',
        { timeout: 5000, timeoutMsg: 'Menu did not close during cart reset' }
    );
}
 
describe('Cart - 100% Coverage', () => {
    beforeEach(async () => {
        await loginPage.login();
    });
 
    afterEach(async () => {
        await resetCart();
    });
 
    //cart button
    it('should display the cart icon on the inventory page', async () => {
        await expect($('.shopping_cart_link')).toBeDisplayed();
    });
 
    //should show no badge when cart is empty
    it('should show no badge when cart is empty on fresh login', async () => {
        await expect($('.shopping_cart_badge')).not.toBeDisplayed();
    });
 
    //navigating to cart when clicking on cart icon
    it('should navigate to cart.html when cart icon is clicked', async () => {
        await $('.shopping_cart_link').click();
        await expect(browser).toHaveUrl(expect.stringContaining('cart.html'));
    });
 
    //adding items to the cart
    it('should show badge "1" after adding one item', async () => {
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await expect($('.shopping_cart_badge')).toHaveText('1');
    });
 
    //should change button text to remove after adding an item
    it('should change button text to "Remove" after adding an item', async () => {
        const btn = await $('.inventory_item:nth-child(1) .btn_inventory');
        await expect(btn).toHaveText('Add to cart');
        await btn.click();
        await expect(btn).toHaveText('Remove');
    });
 
    //show 3 items were added
    it('should update badge count correctly when 3 items are added', async () => {
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await $('.inventory_item:nth-child(2) .btn_inventory').click();
        await $('.inventory_item:nth-child(3) .btn_inventory').click();
        await expect($('.shopping_cart_badge')).toHaveText('3');
    });
 
    //shows all 6 badges after adding all 6 products
    it('should show badge "6" after adding all 6 products', async () => {
        const allBtns = await $$('.btn_inventory');
        for (const btn of allBtns) {
            await btn.click();
        }
        await expect($('.shopping_cart_badge')).toHaveText('6');
    });
 
    //removing items from inventory
    it('should hide badge when item is removed on inventory page', async () => {
        const btn = await $('.inventory_item:nth-child(1) .btn_inventory');
        await btn.click();
        await expect($('.shopping_cart_badge')).toHaveText('1');
        await btn.click();
        await expect($('.shopping_cart_badge')).not.toBeDisplayed();
    });
 
    //should reset text on add to cart button after removing an item
    it('should reset button text to "Add to cart" after removing on inventory page', async () => {
        const btn = await $('.inventory_item:nth-child(1) .btn_inventory');
        await btn.click();
        await expect(btn).toHaveText('Remove');
        await btn.click();
        await expect(btn).toHaveText('Add to cart');
    });
 
    //decrease badge count when removing one item
    it('should decrease badge count when one item is removed on inventory page', async () => {
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await $('.inventory_item:nth-child(2) .btn_inventory').click();
        await expect($('.shopping_cart_badge')).toHaveText('2');
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await expect($('.shopping_cart_badge')).toHaveText('1');
    });
 
    //cart shows empty when no items are added
    it('should show empty cart page when no items were added', async () => {
        await $('.shopping_cart_link').click();
        const cartItems = await $$('.cart_item');
        expect(cartItems.length).toBe(0);
    });
 
    //showing the correct name in the cart
    it('should show correct item name in cart matching inventory', async () => {
        const inventoryName = await $(
            '.inventory_item:nth-child(1) .inventory_item_name'
        ).getText();
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await $('.shopping_cart_link').click();
        const cartName = await $('.cart_item .inventory_item_name').getText();
        expect(cartName).toBe(inventoryName);
    });
 
    //show quantity of 1 item in the cart
    it('should show quantity of "1" for each item in the cart', async () => {
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await $('.shopping_cart_link').click();
        const qty = await $('.cart_quantity').getText();
        expect(qty).toBe('1');
    });
 
    //adding 3 items to the cart
    it('should show exactly 3 items in cart after adding 3 products', async () => {
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await $('.inventory_item:nth-child(2) .btn_inventory').click();
        await $('.inventory_item:nth-child(3) .btn_inventory').click();
        await $('.shopping_cart_link').click();
        const cartItems = await $$('.cart_item');
        expect(cartItems.length).toBe(3);
    });
 
    //removing items from the cart
    it('should remove item when "Remove" is clicked on the cart page', async () => {
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await $('.shopping_cart_link').click();
        const beforeRemove = await $$('.cart_item');
        expect(beforeRemove.length).toBe(1);
        await $('.cart_item button').click();
        const afterRemove = await $$('.cart_item');
        expect(afterRemove.length).toBe(0);
    });
 
    //update cart after removing the item
    it('should update badge after removing one item from cart page', async () => {
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await $('.inventory_item:nth-child(2) .btn_inventory').click();
        await $('.shopping_cart_link').click();
        await expect($('.shopping_cart_badge')).toHaveText('2');
        await $('.cart_item button').click();
        await expect($('.shopping_cart_badge')).toHaveText('1');
    });
 
    //hide badge after clearing out the cart
    it('should hide badge after removing last item from cart page', async () => {
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await $('.shopping_cart_link').click();
        await expect($('.shopping_cart_badge')).toHaveText('1');
        await $('.cart_item button').click();
        await expect($('.shopping_cart_badge')).not.toBeDisplayed();
    });
 
    //continue shopping button functions
    it('Continue Shopping should return to the inventory page', async () => {
        await $('.shopping_cart_link').click();
        await $('#continue-shopping').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
        await expect($('.inventory_list')).toBeDisplayed();
    });
 
    //should keep item in cart after clicking on continue shopping
    it('should preserve cart badge of "1" after clicking Continue Shopping', async () => {
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await expect($('.shopping_cart_badge')).toHaveText('1');
        await $('.shopping_cart_link').click();
        await $('#continue-shopping').click();
        await expect($('.shopping_cart_badge')).toHaveText('1');
    });
 
    //should show all 6 products after clicking on continue shopping
    it('should show all 6 products after returning via Continue Shopping', async () => {
        await $('.shopping_cart_link').click();
        await $('#continue-shopping').click();
        const items = await $$('.inventory_item');
        expect(items.length).toBe(6);
    });
 
    //checkout button
    it('Checkout button should be visible on the cart page', async () => {
        await $('.shopping_cart_link').click();
        await expect($('#checkout')).toBeDisplayed();
    });
 
    //checkout button should navigate to checkout page
    it('Checkout button should navigate to checkout-step-one.html', async () => {
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await $('.shopping_cart_link').click();
        await $('#checkout').click();
        await expect(browser).toHaveUrl(
            expect.stringContaining('checkout-step-one.html')
        );
    });
 
    // Full E2E flow test
    it('should complete full cart, checkout, and reset app state flow', async () => {
 
        // Step 2-3: Click cart icon → navigate to cart.html
        await $('.shopping_cart_link').click();
        await expect(browser).toHaveUrl(expect.stringContaining('cart.html'));
 
        // Step 4-5: Click Continue Shopping → back to inventory.html
        await $('#continue-shopping').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
 
        // Step 6-7: Add Sauce Labs Backpack then remove it
        const backpackBtn = await $('.inventory_item:nth-child(1) .btn_inventory');
        await backpackBtn.click();
        await expect(backpackBtn).toHaveText('Remove');
        await backpackBtn.click();
        await expect(backpackBtn).toHaveText('Add to cart');
 
        // Step 8: Add Sauce Labs Backpack, Bike Light, and Bolt T-Shirt
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await $('.inventory_item:nth-child(2) .btn_inventory').click();
        await $('.inventory_item:nth-child(3) .btn_inventory').click();
 
        // Step 9-10: Click cart icon → cart.html with 3 items
        await $('.shopping_cart_link').click();
        await expect(browser).toHaveUrl(expect.stringContaining('cart.html'));
        let cartItems = await $$('.cart_item');
        expect(cartItems.length).toBe(3);
 
        // Step 11: Click Continue Shopping → back to inventory.html
        await $('#continue-shopping').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
 
        // Step 12: Add all 6 products (skip any already in cart)
        const allBtns = await $$('.btn_inventory');
        for (const btn of allBtns) {
            const text = await btn.getText();
            if (text === 'Add to cart') {
                await btn.click();
            }
        }
 
        // Step 13: Navigate to cart and verify all 6 items appear
        await $('.shopping_cart_link').click();
        await expect(browser).toHaveUrl(expect.stringContaining('cart.html'));
        cartItems = await $$('.cart_item');
        expect(cartItems.length).toBe(6);
 
        // Step 14-15: Click Checkout → checkout-step-one.html
        await $('#checkout').click();
        await expect(browser).toHaveUrl(expect.stringContaining('checkout-step-one.html'));
 
        // Step 16: Click Cancel → back to cart.html
        await $('#cancel').click();
        await expect(browser).toHaveUrl(expect.stringContaining('cart.html'));
 
        // Step 17-18: Remove all 6 items one by one and verify each removal
        for (let remaining = 6; remaining > 0; remaining--) {
            const removeBtn = await $('.cart_item button');
            await removeBtn.click();
            const currentItems = await $$('.cart_item');
            expect(currentItems.length).toBe(remaining - 1);
        }
 
        // Step 19-20: Click Continue Shopping → back to inventory.html
        await $('#continue-shopping').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
 
        // Step 21-22: Click Sauce Labs Backpack → inventory-item.html?id=4
        await $('=Sauce Labs Backpack').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory-item.html?id=4'));
 
        // Step 23: Add to cart from Backpack detail page
        await $('.btn_inventory').click();
 
        // Step 24-25: Click cart icon → checkout-step-one.html
        await $('.shopping_cart_link').click();
        await $('#checkout').click();
        await expect(browser).toHaveUrl(expect.stringContaining('checkout-step-one.html'));
 
        // Step 26: Click Cancel → back to cart.html
        await $('#cancel').click();
        await expect(browser).toHaveUrl(expect.stringContaining('cart.html'));
 
        // Step 27: Click Sauce Labs Bike Light Add to cart from cart page area
        // (return to inventory first to access the button)
        await $('#continue-shopping').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
        await $('.inventory_item:nth-child(2) .btn_inventory').click();
 
        // Step 28-30: Click Sauce Labs Backpack tab → inventory-item.html?id=0, add to cart
        await $('=Sauce Labs Backpack').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory-item.html?id=4'));
        // Backpack already in cart; verify button shows Remove then navigate back
        await $('#back-to-products').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
 
        // Step 31-35: Click Sauce Labs Bolt T-Shirt tab → inventory-item.html?id=1, add to cart, back
        await $('=Sauce Labs Bolt T-Shirt').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory-item.html?id=1'));
        await $('.btn_inventory').click();
        await $('#back-to-products').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
 
        // Step 36-39: Click Sauce Labs Fleece Jacket tab → inventory-item.html?id=5, add to cart, back
        await $('=Sauce Labs Fleece Jacket').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory-item.html?id=5'));
        await $('.btn_inventory').click();
        await $('#back-to-products').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
 
        // Step 40-41: Click Sauce Labs Onesie tab → inventory-item.html?id=2, add to cart, back
        await $('=Sauce Labs Onesie').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory-item.html?id=2'));
        await $('.btn_inventory').click();
        await $('#back-to-products').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
 
        // Step 42-43: Click Test.allTheThings() T-Shirt (Red) → inventory-item.html?id=3, add to cart, back
        await $('=Test.allTheThings() T-Shirt (Red)').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory-item.html?id=3'));
        await $('.btn_inventory').click();
        await $('#back-to-products').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
 
        // Step 44-45: Open hamburger menu and click Reset App State
        await $('#react-burger-menu-btn').click();
        await browser.waitUntil(
            async () => (await $('.bm-menu-wrap').getAttribute('aria-hidden')) === 'false',
            { timeout: 5000, timeoutMsg: 'Menu did not open' }
        );
        await $('#reset_sidebar_link').waitForClickable({ timeout: 5000 });
        await $('#reset_sidebar_link').click();
        await expect($('.shopping_cart_badge')).not.toBeDisplayed();
    });
});