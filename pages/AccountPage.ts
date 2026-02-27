import type {Page, Locator} from '@playwright/test';
export class AccountPage {
  readonly page: Page;
  readonly myAccountHeading: Locator;
  readonly affiliate: Locator;

  constructor(page: Page)
   {
    this.page = page;
    this.myAccountHeading = page.locator("//h1[normalize-space()='My Account']");
    this.affiliate = page.getByRole('link', { name: 'Affiliate', exact: true });
  }

  async isMyAccountVisible(): Promise<boolean> {
    return await this.myAccountHeading.isVisible();
  }

  async clickAffiliate(): Promise<void>
    {
        await this.affiliate.click();
    }
}