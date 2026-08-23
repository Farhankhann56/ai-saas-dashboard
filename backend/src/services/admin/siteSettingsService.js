import { SiteSetting } from '../../models/SiteSetting.js';

const DEFAULT_SETTINGS = {
  siteName: 'AI SaaS Dashboard',
  supportEmail: 'support@example.com',
  maintenanceMode: false,
  defaultRequestLimit: 50,
};

export const siteSettingsService = {
  async getAll() {
    const rows = await SiteSetting.find().exec();
    const stored = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    return { ...DEFAULT_SETTINGS, ...stored };
  },

  async update({ siteName, supportEmail, maintenanceMode, defaultRequestLimit }) {
    const entries = Object.entries({ siteName, supportEmail, maintenanceMode, defaultRequestLimit })
      .filter(([, value]) => value !== undefined);

    await Promise.all(
      entries.map(([key, value]) => SiteSetting.findOneAndUpdate({ key }, { key, value }, { upsert: true }))
    );

    return this.getAll();
  },
};