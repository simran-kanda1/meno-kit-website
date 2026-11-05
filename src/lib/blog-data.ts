export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  author: string
  authorDetail: string
  date: string
  readTime: string
  category: string
  body?: string[]
  comingSoon?: boolean
}

export const blogPosts: BlogPost[] = [
  {
    slug: "expert-insights-coming-soon",
    title: "Our first article is not ready yet",
    excerpt:
      "Nothing is published yet. When an article is ready, we will say who wrote it and what it covers.",
    author: "Meno-Kit",
    authorDetail: "Coming soon",
    date: "Coming soon",
    readTime: "—",
    category: "Launching soon",
    comingSoon: true,
  },
]

export const upcomingBlogTopics = [
  "Hormonal shifts in perimenopause",
  "Sleep and nutrition during menopause",
  "Brain fog — myth vs. clinical reality",
]

export const expertContributorTypes = [
  "Menopause specialists and OB-GYNs",
  "Registered dietitians and nutritionists",
  "Sleep medicine and mental health clinicians",
  "Women's health researchers and educators",
]

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}
