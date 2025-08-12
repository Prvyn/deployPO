// const { Builder, By, Key, until } = require('selenium-webdriver');

// const PO_LIST = [
// "MA MX NL v01 11 EN pTE ETE FM",
// "MA MX NL v01 00 EN pTE ETE U01"
// ];

// (async function openMultipleTabs() {
//   const driver = await new Builder().forBrowser('chrome').build();

//   try {
//     // First tab for login
//     await driver.get('https://cms.hmhco.com/share/page/');

//     // 1. Click the SSO login button
//     const readingDiv1 = await driver.wait(
//       until.elementLocated(By.xpath(`//*[@id="loginSSOContainerDiv"]/div[1]/div`)),
//       15000
//     );
//     await readingDiv1.click();

//     // 2. Enter username & password
//     await driver.wait(until.elementLocated(By.id('okta-signin-username')), 10000);
//     await driver.findElement(By.id('okta-signin-username')).sendKeys('praveen.mishra@hmhco.com'); // ✅ Replace with real username

//     await driver.wait(until.elementLocated(By.id('okta-signin-password')), 10000);
//     await driver.findElement(By.id('okta-signin-password')).sendKeys('May2025@Edtech'); // ✅ Replace with real password

//     await driver.findElement(By.id('okta-signin-submit')).click();

//     // 3. Handle security question if needed
//     try {
//       const securityInput = await driver.wait(
//         until.elementLocated(By.css('input[type="password"][name="answer"]')),
//         8000
//       );
//       await securityInput.sendKeys('mario');
//       const verifyButton = await driver.findElement(By.css('input[type="submit"][value="Verify"]'));
//       await verifyButton.click();
//       console.log('✅ Security question answered.');
//     } catch {
//       console.log('ℹ️ Security question not shown.');
//     }

//     // Wait for the page to fully load after login
//     await driver.sleep(4000);

//     // Now open each PO in a new tab
//     for (let i = 0; i < PO_LIST.length; i++) {
//       const po = PO_LIST[i];

//       if (i !== 0) {
//         // Open new tab (Ctrl + t)
//         await driver.switchTo().newWindow('tab');
//         await driver.get('https://cms.hmhco.com/share/page/');
//       }

//       // Input field for PO search
//       let input = await driver.wait(
//         until.elementLocated(By.xpath('//*[@id="HEADER_SEARCHBOX_FORM_FIELD"]')),
//         10000
//       );
//       await input.clear();
//       await input.sendKeys(po);

//       // Wait for search results to     load
//       await driver.sleep(2000);

//       // Try to find and click the matching result
//       const allElements = await driver.findElements(By.xpath('//*[contains(text(),"' + po + '")]'));

//       let clicked = false;
//       for (let el of allElements) {
//         const text = await el.getText();
//         if (text.includes(po)) {
//           await el.click();
//           console.log(`✅ [${po}] Clicked on matching result.`);
//           clicked = true;
//           break;
//         }
//       }

//       if (!clicked) {
//         console.log(`❌ [${po}] No matching result found.`);
//       }

//       // Optional wait before moving to next PO
//       await driver.sleep(1000);

//       await driver.executeScript("window.scrollTo(0, document.body.scrollHeight);");
//   await driver.sleep(2000); // wait for bottom elements to load

//   // 🎯 Find and click the "Generate Epub" button
//   try {
//     // Wait for the element with structure div > a > span containing the text
//    const span = await driver.wait(until.elementLocated(By.xpath('//span[contains(text(), "Generate ePub (CI)")]')), 10000);
//   const aTag = await span.findElement(By.xpath('ancestor::a'));
// await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", aTag);
// await driver.wait(until.elementIsVisible(aTag), 10000);
// await driver.wait(async () => await aTag.isEnabled(), 10000);
// await driver.executeScript("arguments[0].click();", aTag);

// await driver.sleep(2000);
// } catch (error) {
//     console.error(`❌ [${po}] Failed to click Generate ePub (CI):`, error);
// }

//   await driver.sleep(2000); // optional wait before next PO
//     }

//   } catch (err) {
//     console.error("❌ Error:", err);
//   }
// })();
// from   here this   high  demand  for   automation  in  content  generation  and  management  is  driving  the  need  for  more  sophisticated  tools  and  platforms.  As  a  result,  we  can  expect  to  see  continued  investment  in  AI-powered  solutions  that  streamline  workflows,  enhance  collaboration,  and  improve  overall  efficiency  in  the  content  creation  process.

const { Builder, By, Key, until } = require('selenium-webdriver');

const PO_LIST = [
   "MA MX NL v01 00 EN pTE ETE U01",
   "MA MX NL v01 00 EN pTE ETE U03"
];

(async function openMultipleTabs() {
  const driver = await new Builder().forBrowser('chrome').build();
  const poTabs = {}; // PO name -> tab handle

  try {
    // 1. Login page
    await driver.get('https://cms.hmhco.com/share/page/');

    // Click the SSO login button
    const readingDiv1 = await driver.wait(
      until.elementLocated(By.xpath(`//*[@id="loginSSOContainerDiv"]/div[1]/div`)),
      15000
    );
    await readingDiv1.click();

    // Username & password
    await driver.wait(until.elementLocated(By.id('okta-signin-username')), 10000);
    await driver.findElement(By.id('okta-signin-username')).sendKeys('praveen.mishra@hmhco.com'); // username

    await driver.wait(until.elementLocated(By.id('okta-signin-password')), 10000);
    await driver.findElement(By.id('okta-signin-password')).sendKeys('Aug2025@Edtech'); // password
    await driver.findElement(By.id('okta-signin-submit')).click();

    // Security question (optional)
    try {
      const securityInput = await driver.wait(
        until.elementLocated(By.css('input[type="password"][name="answer"]')),
        8000
      );
      await securityInput.sendKeys('mario');
      const verifyButton = await driver.findElement(By.css('input[type="submit"][value="Verify"]'));
      await verifyButton.click();
      console.log('✅ Security question answered.');
    } catch {
      console.log('ℹ️ Security question not shown.');
    }

    await driver.sleep(4000);

    // 2. Open each PO in separate tab and generate CI
    for (let i = 0; i < PO_LIST.length; i++) {
      const po = PO_LIST[i];

      if (i !== 0) {
        await driver.switchTo().newWindow('tab');
        await driver.get('https://cms.hmhco.com/share/page/');
      }

      let input = await driver.wait(
        until.elementLocated(By.xpath('//*[@id="HEADER_SEARCHBOX_FORM_FIELD"]')),
        10000
      );
      await input.clear();
      await input.sendKeys(po);

      await driver.sleep(2000);

      const allElements = await driver.findElements(By.xpath('//*[contains(text(),"' + po + '")]'));
      let clicked = false;
      for (let el of allElements) {
        const text = await el.getText();
        if (text.includes(po)) {
          await el.click();
          console.log(`✅ [${po}] Clicked on matching result.`);
          clicked = true;
          break;
        }
      }

      if (!clicked) {
        console.log(`❌ [${po}] No matching result found.`);
      }

      await driver.sleep(1000);

      await driver.executeScript("window.scrollTo(0, document.body.scrollHeight);");
      await driver.sleep(2000);

      try {
        const span = await driver.wait(
          until.elementLocated(By.xpath('//span[contains(text(), "Generate ePub (CI)")]')),
          10000
        );
        const aTag = await span.findElement(By.xpath('ancestor::a'));
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", aTag);
        await driver.wait(until.elementIsVisible(aTag), 10000);
        await driver.wait(async () => await aTag.isEnabled(), 10000);
        await driver.executeScript("arguments[0].click();", aTag);
        console.log(`📚 [${po}] Clicked on Generate ePub (CI).`);
        await driver.sleep(2000);
      } catch (error) {
        console.error(`❌ [${po}] Failed to click Generate ePub (CI):`, error);
      }

      const handle = await driver.getWindowHandle();
      poTabs[po] = handle;
    }

    // 3. Function to check status & create version
    async function checkAndVersionPO(po) {
      try {
        await driver.switchTo().window(poTabs[po]);

        // Click Audit History
        const span = await driver.wait(
          until.elementLocated(By.xpath('//*[contains(text(), "Audit History")]')),
          10000
        );
        const aTag = await span.findElement(By.xpath('ancestor::a'));
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", aTag);
        await driver.executeScript("arguments[0].click();", aTag);
        await driver.sleep(2000);

        // First row last column
         const targetCell = await driver.wait(
        until.elementLocated(By.xpath('//*[@id="yui-rec110-viewDetails"]/img')),
        10000
    );

    // Find the clickable <a> (through div > a > img)
    const clickable = await targetCell.findElement(By.xpath('//*[@id="yui-rec110-viewDetails"]/img'));

    // Scroll into view and click
    await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", clickable);
    await driver.wait(until.elementIsVisible(clickable), 5000);
    await driver.wait(async () => await clickable.isEnabled(), 5000);
    await driver.executeScript("arguments[0].click();", clickable);

    console.log(`✅ [${po}] Clicked the cell icon successfully.`);

        // Second table status check
        let status = '';
        do {
          const statusCell = await driver.findElement(
            By.xpath('//*[@id="auditData"]/table/tbody/tr[47]/td[3]') // yaha status ka sahi column index lagao
          );
          status = (await statusCell.getText()).trim().toLowerCase();
          console.log(`[${po}] Status: ${status}`);
          if (status !== 'success') {
            await driver.sleep(60000); // 1 min
          }
        } while (status !== 'success');

        // Click Versions
        const versionSpan = await driver.wait(
          until.elementLocated(By.xpath('//span[contains(text(), "Versions")]')),
          10000
        );
        const versionATag = await versionSpan.findElement(By.xpath('ancestor::a'));
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", versionATag);
        await driver.executeScript("arguments[0].click();", versionATag);

        // Input box
        const input = await driver.wait(
          until.elementLocated(By.xpath('//input[@type="text"]')),
          10000
        );
        await input.clear();
        await input.sendKeys('Epub update');

        // OK button
        const okBtn = await driver.wait(
          until.elementLocated(By.xpath('//button[contains(text(), "OK")]')),
          10000
        );
        await okBtn.click();

        console.log(`✅ [${po}] Version created.`);
      } catch (err) {
        console.error(`❌ [${po}] Error: ${err.message}`);
      }
    }

    // 4. Background check loop (runs every 6 minutes)
    while (true) {
      for (let po of Object.keys(poTabs)) {
        await checkAndVersionPO(po);
      }
      console.log('⌛ Waiting 6 minutes before next check...');
      await driver.sleep(6 * 60 * 1000);
    }

  } catch (err) {
    console.error("❌ Error:", err);
  }
})();
