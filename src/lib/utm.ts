/**
 * UTM parameter helpers for tracking conversion links
 */

/**
 * Appends UTM parameters to a URL for tracking purposes
 * @param url - Base URL (e.g., Substack subscribe page)
 * @returns URL with UTM parameters appended
 */
export function withUtmTracking(url: string): string {
  if (!url) return url;
  
  const separator = url.includes("?") ? "&" : "?";
  const utmParams = [
    "utm_source=mekong_arc",
    "utm_medium=web",
    "utm_campaign=newsletter_signup",
  ].join("&");
  
  return `${url}${separator}${utmParams}`;
}

/**
 * Gets Substack URL with UTM tracking
 * @param baseUrl - Base Substack URL from SITE_CONFIG
 * @returns URL with UTM parameters or empty string if not configured
 */
export function getSubstackUrlWithUtm(baseUrl: string): string {
  if (!baseUrl) return "";
  return withUtmTracking(baseUrl);
}