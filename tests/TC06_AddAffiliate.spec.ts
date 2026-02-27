import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { AffiliatePage } from '../pages/AffiliatePage';
import { AccountPage } from '../pages/AccountPage';

test('@regression TC06_AddAffiliate', async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);
  const affiliate = new AffiliatePage(page);
  const accountpage = new AccountPage(page);

  await home.goto();
  await home.openMyAccount();
  await home.clickLogin();
  await login.login('s_dc7@yahoo.com', 'enter_password');
  await expect(accountpage.myAccountHeading).toContainText('My Account');
  await accountpage.clickAffiliate();
  await affiliate.fillAffiliateForm({
    company: 'CloudBerry',
    website: 'cloudberry.services',
    taxId: '12345',
    payeeName: 'Santoshsingh',
  });
  await affiliate.submit();

  await affiliate.expectSuccessContains('Success');
});