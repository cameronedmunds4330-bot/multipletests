const loginPage = require('../pageobjects/login.page.js');
const menuPage = require('../pageobjects/menu.page.js');
const inventoryPage = require('../pageobjects/inventory.page.js');
const cartPage = require('../pageobjects/cart.page.js');

describe('Hamburger Menu – 100% Coverage', () => {

    beforeEach(async () => {
        await loginPage.login();
        await inventoryPage.waitForInventoryPage();
    });

    it('should display the hamburger button on the inventory page', async () => {
        await expect(menuPage.hamburgerButton).toBeDisplayed();
    });

    it('should start with the menu closed before clicking', async () => {
        await expect(menuPage.menuWrap).toHaveAttr('aria-hidden', 'true');
    });

    it('should open the menu when hamburger button is clicked', async () => {
        await menuPage.openMenu();
        await expect(menuPage.menuWrap).toHaveAttr('aria-hidden', 'false');
    });

    it('should show all 4 links when the menu is open', async () => {
        await menuPage.openMenu();
        await expect(menuPage.allItemsLink).toBeDisplayed();
        await expect(menuPage.aboutLink).toBeDisplayed();
        await expect(menuPage.logoutLink).toBeDisplayed();
        await expect(menuPage.resetAppStateLink).toBeDisplayed();
    });

    it('should close the menu when the X button is clicked', async () => {
        await menuPage.openMenu();
        await expect(menuPage.menuWrap).toHaveAttr('aria-hidden', 'false');
        await menuPage.closeMenu();
        await expect(menuPage.menuWrap).toHaveAttr('aria-hidden', 'true');
    });

    it('All Items should return to inventory page from cart page', async () => {
        await cartPage.openCartPage();
        await expect(browser).toHaveUrl(expect.stringContaining('cart.html'));

        await menuPage.openMenu();
        await menuPage.selectAllItems();

        await inventoryPage.waitForInventoryPage();
        await expect(inventoryPage.inventoryList).toBeDisplayed();
    });

    it('All Items should show all 6 products on the inventory page', async () => {
        await menuPage.openMenu();
        await menuPage.selectAllItems();

        await expect(inventoryPage.getAllProducts()).resolves.toHaveLength(6);
    });

    it('About link should have the correct href pointing to saucelabs.com', async () => {
        await menuPage.openMenu();
        await expect(menuPage.aboutLink).toHaveAttr('href', 'https://saucelabs.com/');
    });

    it('Logout should redirect to the login page', async () => {
        await menuPage.openMenu();
        await menuPage.logout();

        await expect(browser).toHaveUrl('https://www.saucedemo.com/');
        await expect(loginPage.loginButton).toBeDisplayed();
    });

    it('should block direct access to inventory after logout', async () => {
        await menuPage.openMenu();
        await menuPage.logout();

        await browser.url('https://www.saucedemo.com/inventory.html');

        await expect(browser).toHaveUrl('https://www.saucedemo.com/');
        await expect(loginPage.loginButton).toBeDisplayed();
    });

    it('Reset App State should remove the cart badge', async () => {
        await inventoryPage.addFirstItemToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');

        await menuPage.openMenu();
        await menuPage.resetAppState();

        await expect(inventoryPage.cartBadge).not.toBeDisplayed();
    });

    it('Reset App State should clear badge when all 6 items were added', async () => {
        await inventoryPage.addAllItemsToCart();
        await expect(inventoryPage.cartBadge).toHaveText('6');

        await menuPage.openMenu();
        await menuPage.resetAppState();

        await expect(inventoryPage.cartBadge).not.toBeDisplayed();
    });

    it('[KNOWN BUG] Reset App State clears badge but button stays as Remove', async () => {
        await inventoryPage.addFirstItemToCart();
        await expect(inventoryPage.firstItemButton).toHaveText('Remove');
        await expect(inventoryPage.cartBadge).toHaveText('1');

        await menuPage.openMenu();
        await menuPage.resetAppState();

        await expect(inventoryPage.cartBadge).not.toBeDisplayed();
        await expect(inventoryPage.firstItemButton).toHaveText('Remove'); // known bug

        await cartPage.openCartPage();
        await expect(cartPage.getCartItems()).resolves.toHaveLength(0);
    });

});
