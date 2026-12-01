const assert = require('node:assert/strict');

describe('API Demos tests', () => {

    it('should enter country in Auto Complete', async () => {

        await $('~Views').click();
        await $('~Auto Complete').click();
        await $('~1. Screen Top').click();

        const fieldById = await $('id:io.appium.android.apis:id/edit');
        const fieldByClass = await $('android.widget.AutoCompleteTextView');
        const fieldByXPath = await $('//android.widget.AutoCompleteTextView');

        assert.equal(await fieldById.isExisting(), true);
        assert.equal(await fieldByClass.isExisting(), true);
        assert.equal(await fieldByXPath.isExisting(), true);

        await fieldById.setValue('Germany');

        assert.equal(await fieldById.getText(), 'Germany');
    });

    it('should change date in Date Widgets', async () => {

        for (let i = 0; i < 3; i++) {
            await driver.back();
        }

        await $('~Views').click();
        await $('~Date Widgets').click();
        await $('~1. Dialog').click();

        await $('id:io.appium.android.apis:id/pickDate').click();

        await $('id:android:id/next').click();

        await $('~01 January 2027').click();
        await $('id:android:id/button1').click();

        const dateDisplay = await $('id:io.appium.android.apis:id/dateDisplay');

        assert.ok((await dateDisplay.getText()).includes('1-1-2027'));
        assert.equal(await $('id:android:id/datePicker').isExisting(), false);
    });

    it('should test Messenger Service', async () => {

        for (let i = 0; i < 3; i++) {
            await driver.back();
        }

        await $('~App').click();
        await $('~Service').click();
        await $('~Messenger Service').click();

        await $('~Bind Service').click();

        const response = await $('//*[contains(@text, "Received from service")]');

        await driver.waitUntil(async () => {
            return await response.isExisting();
        }, {
            timeout: 10000,
            timeoutMsg: 'Service response was not received'
        });

        const message = await response.getText();

        assert.match(message, /^Received from service: \d+$/);

        await $('~Unbind Service').click();

        const unbindingMessage = await $('//*[contains(@text, "Unbinding.")]');

        await unbindingMessage.waitForExist({
            timeout: 10000,
            timeoutMsg: 'Service was not unbound'
        });

        assert.ok(await unbindingMessage.isExisting());
        assert.ok(!(await response.isExisting()));

        for (let i = 0; i < 3; i++) {
            await driver.back();
        }

        await driver.terminateApp('io.appium.android.apis');
    });

});
