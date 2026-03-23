/**
 * Utility functions for mapping marketing badge values to display labels and colors
 * This can be used across all pages/components that show product badges
 */

export interface BadgeInfo {
  badge: string | null
  badgeBg: string
}

/**
 * Maps badge value from admin panel to display text and color classes
 * @param badgeValue - The badge value from promoBadge field (e.g., 'new', 'best-seller', 'featured', 'flash')
 * @returns Object with display label and Tailwind color classes
 */
export function getBadgeInfo(badgeValue: string | null): BadgeInfo {
  if (!badgeValue) return { badge: null, badgeBg: '' }

  const badgeMap: Record<string, { label: string; bgClass: string }> = {
    new: { label: 'New', bgClass: 'bg-primary-container text-on-primary-container' },
    'best-seller': { label: 'Best Seller', bgClass: 'bg-[#1b1c1c] text-white' },
    featured: { label: 'Featured', bgClass: 'bg-primary text-on-primary' },
    flash: { label: 'Flash Sale', bgClass: 'bg-error text-on-error' },
  }

  const info = badgeMap[badgeValue]
  return info
    ? { badge: info.label, badgeBg: info.bgClass }
    : { badge: badgeValue, badgeBg: 'bg-primary text-on-primary' }
}

/**
 * Gets the first badge from an array of badge values
 * @param badgeArray - Array of badge values from promoBadge field
 * @returns BadgeInfo for the first badge, or null if no badges
 */
export function getFirstBadgeInfo(badgeArray: string[] | null | undefined): BadgeInfo {
  if (!badgeArray || !Array.isArray(badgeArray) || badgeArray.length === 0) {
    return { badge: null, badgeBg: '' }
  }

  return getBadgeInfo(badgeArray[0])
}

/**
 * Gets all badges from an array of badge values
 * @param badgeArray - Array of badge values from promoBadge field
 * @returns Array of BadgeInfo objects for all badges
 */
export function getAllBadgesInfo(badgeArray: string[] | null | undefined): BadgeInfo[] {
  if (!badgeArray || !Array.isArray(badgeArray)) {
    return []
  }

  return badgeArray.map((badge) => getBadgeInfo(badge))
}
