export const FOUNDATION_URL = "https://www.theblacklotusfoundation.org";
export const CONTACT_EMAIL = "theblacklotusinstitute@gmail.com";
export const mailto = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

/**
 * The Workspace Simulator (github.com/mrodavis/workspace-sim): task boards,
 * CRM and inbox practice at Harborline Builders. Its own site and accounts;
 * Black Lotus learners join the open, self-paced Black Lotus class.
 */
export const WORKSPACE_SIMULATOR_URL = "https://workspace.beocdigital.org";
export const WORKSPACE_CLASS_CODE = "HBNG-HYBS";
export const workspaceSignUpUrl = () => `${WORKSPACE_SIMULATOR_URL}/signup?code=${WORKSPACE_CLASS_CODE}`;

/**
 * The Paper Trading Lab: a self-contained page at public/paper-trading/lab.html,
 * shared with BEOC Digital. No accounts and no server; progress stays in the
 * learner's browser. data-site="lotus" on its <html> tag sets the Black Lotus
 * look and opens every lesson, shorting and options included, from the start.
 */
export const PAPER_TRADING_LAB_URL = "/paper-trading/lab.html";
