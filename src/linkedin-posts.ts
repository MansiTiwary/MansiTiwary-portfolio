// Add public posts using their actual publication dates and official LinkedIn embed URLs.
// Optional preview text and images should come from the original post.
export interface LinkedInPost {
  publishedAt: string;
  embedUrl: string;
  postUrl?: string;
  preview?: string;
  imageUrl?: string;
}
export const linkedInPosts: LinkedInPost[] = [];
