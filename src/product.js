/**
 * The site's own version from package.json, inlined at build time. The header badge and the hero
 * eyebrow both show it, so keep package.json in step with the released app.
 */
const APP_VERSION = __APP_VERSION__;

/** Just the marketing part: 1.2.3 reads as "1.2". */
export const APP_VERSION_SHORT = APP_VERSION.split(".").slice(0, 2).join(".");

export const REPO_URL = "https://github.com/Cosmonaut-app/Cosmonaut";
export const DOWNLOAD_URL = `${REPO_URL}/releases/latest`;
export const ISSUES_URL = `${REPO_URL}/issues`;
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`;
