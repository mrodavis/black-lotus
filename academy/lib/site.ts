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
