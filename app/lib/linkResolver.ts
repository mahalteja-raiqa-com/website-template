/**
 * Link resolver utility
 * Replaces Sanity link resolver functionality
 */

export type Link = {
  _type?: string;
  linkType?: 'href' | 'slug';
  href?: string;
  slug?: string;
  openInNewTab?: boolean;
};

// Alias for backward compatibility
export type SanityLink = Link;

/**
 * Resolves a link object to a URL string
 * @param link - Link object with href or slug
 * @returns Resolved URL string
 */
export function linkResolver(link: Link | string | null | undefined): string {
  if (!link) return '/';
  
  // If it's already a string, return it
  if (typeof link === 'string') return link;
  
  // Handle href type
  if (link.linkType === 'href' && link.href) {
    return link.href;
  }
  
  // Handle slug type
  if (link.linkType === 'slug' && link.slug) {
    return link.slug.startsWith('/') ? link.slug : `/${link.slug}`;
  }
  
  // Fallback to href if available
  if (link.href) {
    return link.href;
  }
  
  // Fallback to slug if available
  if (link.slug) {
    return link.slug.startsWith('/') ? link.slug : `/${link.slug}`;
  }
  
  return '/';
}

