import "server-only";

/**
 * The only payment provider so far is a sandbox that lets anyone mark a payment as successful.
 * Registration therefore stays closed on a production build unless it is switched on deliberately.
 */
export const isDemoMode = process.env.REGISTRATION_DEMO === "true" || process.env.NODE_ENV === "development";

export const isRegistrationOpen = isDemoMode;
