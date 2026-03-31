export default class Page {
open (path) {
return browser.url(`https://www.saucedemo.com/${path}`);
}
}
const { $ } = require('@wdio/globals')
const Page = require('./page');
class SecurePage extends Page {
get flashAlert () {
return $('#flash');
}
}
module.exports = new SecurePage();