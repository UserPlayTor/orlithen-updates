/*
 * ORLITHEN website: the ONE file to edit for links, contacts and partners.
 *
 * Every value here is verified or deliberately empty. An empty value ("")
 * hides whatever uses it on the page, so nothing fake is ever shown.
 * Fill a value in, save, publish: the page picks it up everywhere.
 */
window.ORLITHEN_CONFIG = {
  // --- Downloads -----------------------------------------------------------
  // Microsoft Store listing (verified, live).
  microsoftStoreUrl: "https://apps.microsoft.com/detail/9NDRV0W99C2N",
  // Windows installer from GitHub: always the newest release.
  windowsInstallerUrl:
    "https://github.com/UserPlayTor/orlithen-updates/releases/latest/download/OrlithenBrowser-win-Setup.exe",
  // Android and Linux links, and the versions below, update by themselves:
  // site.js asks GitHub for the newest release that has a file for each
  // system. These values only show if GitHub cannot be reached.
  autoUpdateDownloads: true,
  androidApkUrl:
    "https://github.com/UserPlayTor/orlithen-updates/releases/download/v0.4.0/orlithen-0.4.0-android.apk",
  linuxDebUrl:
    "https://github.com/UserPlayTor/orlithen-updates/releases/download/v0.5.6/orlithen_0.5.6_amd64.deb",
  linuxTarUrl:
    "https://github.com/UserPlayTor/orlithen-updates/releases/download/v0.5.6/orlithen-0.5.6-linux-x86_64.tar.gz",

  // Versions shown on the download cards ("" hides them until GitHub answers).
  windowsVersion: "0.5.6",
  androidVersion: "0.4.0",
  linuxVersion: "0.5.6",

  // --- Project links -------------------------------------------------------
  // Public repository (releases only; the browser's source is private).
  githubRepoUrl: "https://github.com/UserPlayTor/orlithen-updates",
  githubReleasesUrl: "https://github.com/UserPlayTor/orlithen-updates/releases",
  githubIssuesUrl: "https://github.com/UserPlayTor/orlithen-updates/issues",
  privacyPolicyUrl:
    "https://github.com/UserPlayTor/orlithen-updates/blob/main/PRIVACY.md",
  // No terms of use published yet: leave "" until one exists.
  termsUrl: "",

  // --- Contact (NOT SET YET: add real addresses when you have them) --------
  // e.g. "hello@yourdomain.com". While empty, the site sends people to
  // GitHub issues instead, and says that those are public.
  contactEmail: "",
  partnershipEmail: "",

  // --- Social accounts (only real, official ones) --------------------------
  // e.g. { label: "X", url: "https://x.com/yourhandle" }
  social: [],

  // --- Partners ------------------------------------------------------------
  // Empty today: the page shows "Independent today. Open to collaboration."
  // To add one: { name: "Company", url: "https://...", logo: "assets/img/partners/company.svg",
  //               description: "One line on the collaboration." }
  partners: [],
};
