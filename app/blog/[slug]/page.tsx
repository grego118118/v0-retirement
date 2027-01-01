import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, Clock, ArrowLeft, Share2, Bookmark, User, Tag } from "lucide-react"
import { blogPosts } from "@/lib/blog-data"
import BlogPostClient from "./page-client"
// Import the TableOfContents component
import { TableOfContents } from "@/components/blog/table-of-contents"
import { WepGpoTimeline } from "@/components/blog/wep-gpo-timeline"
import { generateSEOMetadata } from "@/components/seo/metadata"
import { BlogHeroImage, RelatedPostImage } from "@/components/blog/blog-image"
import { CalculatorCTA } from "@/components/blog/calculator-cta"
import { OrganicCalculatorBanner } from "@/components/seo/organic-calculator-banner"
import { OrganicCalculatorConversion } from "@/components/seo/organic-calculator-cta"
import { ReportCTA } from "@/components/blog/report-cta"
import { NewsletterSignup } from "@/components/email/newsletter-signup"
import { ResponsiveAd, PremiumAlternative } from "@/components/ads/adsense"
import { BreadcrumbStructuredData, BlogPostingStructuredData, FAQStructuredData } from "@/components/seo/structured-data"
import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { GUIDE_REVIEW_ISO, GUIDE_REVIEW_LABEL, guideShowsReviewDate } from "@/lib/blog-review-date"
import { isTeacherBlogPost, teacherCalculatorBlogHref } from "@/lib/blog/teacher-post"
import { MTRS_CHART_BLOG_HREF } from "@/lib/blog/mtrs-retirement-chart-post"
import { stripInternalUtmsFromHtml } from "@/lib/seo/internal-href"

export const dynamic = "force-dynamic"
export const fetchCache = "force-no-store"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((post) => post.id === slug)

  if (!post) {
    return generateSEOMetadata({
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found.",
      path: `/blog/${slug}`,
    })
  }

  return generateSEOMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.id}`,
    keywords: post.tags,
    ogImage: post.image || '/images/og-image.jpg',
  })
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params

  // 1. Try static file first (legacy/fastest)
  let post: any = blogPosts.find((post) => post.id === slug)

  // 2. If not found, try Database. Import Prisma only then, so a static
  // post still renders when DATABASE_URL is unset (preview builds).
  if (!post) {
    const { prisma } = await import("@/lib/prisma")
    const dbPost = await prisma.blogPost.findUnique({
      where: { slug: slug }
    })

    if (dbPost && dbPost.status === 'published') {
      post = {
        id: dbPost.slug,
        title: dbPost.title,
        description: dbPost.excerpt || "",
        date: dbPost.publishedAt ? new Date(dbPost.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : "",
        readTime: `${Math.ceil((dbPost.content?.replace(/<[^>]*>/g, '').split(/\s+/).length || 1000) / 200)} min read`,
        author: "Greg Oravec",
        authorTitle: "30-year Massachusetts state employee",
        category: "General", // Need to fetch category relation if strictly needed, or default
        tags: dbPost.seoKeywords,
        image: dbPost.featuredImageUrl || "/images/blog/default-blog-image.svg",
        content: dbPost.content,
        relatedPosts: [] // DB related posts logic would be complex, leaving empty for now
      }
    }
  }

  if (!post) {
    notFound()
  }

  const relatedPosts = post.relatedPosts ? blogPosts.filter((p) => post.relatedPosts?.includes(p.id)) : []


  // Check if this is the Social Security Fairness Act post
  const isSSFAPost = post.id === "social-security-fairness-act-what-massachusetts-state-employees-need-to-know"
  const isTeacherPost = isTeacherBlogPost({ category: post.category, slug: post.id, id: post.id })
  const isMtrsChartPost = post.id === "mtrs-retirement-chart"
  const teacherCalculatorHref = isMtrsChartPost
    ? MTRS_CHART_BLOG_HREF
    : teacherCalculatorBlogHref(post.id)
  const conversionPosts: Record<
    string,
    { campaign: string; audience: "state" | "teachers" | "both"; message: string }
  > = {
    "massachusetts-retirement-groups-1-4-complete-guide": {
      campaign: "groups_1_4_guide",
      audience: "both",
      message: "See how your retirement group changes the pension estimate.",
    },
    "massachusetts-state-retirement-pay-dates-2026": {
      campaign: "pay-dates",
      audience: "both",
      message: "Know the deposit date — then estimate the monthly pension that will arrive.",
    },
    "massachusetts-state-retirement-pay-dates-2027": {
      campaign: "pay-dates",
      audience: "both",
      message: "Know the 2027 deposit date — then estimate the monthly pension that will arrive.",
    },
    "massachusetts-cola-2026-complete-guide": {
      campaign: "cola_2026_guide",
      audience: "state",
      message: "See how the $13,000 COLA base applies to your own Option A, B, or C pension.",
    },
    "understanding-massachusetts-pension-options": {
      campaign: "pension_options_guide",
      audience: "both",
      message: "Compare Option A, B, and C dollars for your own salary, years, and ages.",
    },
    "retirement-planning-for-massachusetts-state-employees": {
      campaign: "retirement_planning_timeline",
      audience: "state",
      message: "Put a dollar estimate next to this planning timeline.",
    },
    "mtrs-retirementplus-180-day-transfer": {
      campaign: "rplus_180_day",
      audience: "teachers",
      message: "See how RetirementPlus changes your own MTRS Option A, B, and C estimate.",
    },
    "is-option-c-worth-it-massachusetts": {
      campaign: "option_c_worth_it",
      audience: "both",
      message: "Compare Option A, B, and C dollars, including the survivor check, for your own ages.",
    },
    "massachusetts-pension-service-credit-buyback": {
      campaign: "service_buyback",
      audience: "both",
      message: "See what extra creditable-service years do to your own pension estimate.",
    },
  }
  const conversionCta = conversionPosts[post.id]
  const organicBanner = conversionCta
    ? {
        campaign: conversionCta.campaign,
        audience: conversionCta.audience,
        message: conversionCta.message,
        utmSource: "organic",
      }
    : isTeacherPost
      ? {
          campaign: isMtrsChartPost ? "mtrs_chart" : post.id,
          audience: "teachers" as const,
          message: "See your own MTRS estimate, including RetirementPlus.",
          utmSource: "blog",
        }
      : null

  // Split the content to insert the timeline for the SSFA post
  const postContent = stripInternalUtmsFromHtml(post.content || "")
  let contentBefore = postContent
  let contentAfter = ""

  if (isSSFAPost) {
    // Find a good insertion point after the "Implementation Timeline" section
    const insertPoint = postContent.indexOf("<h2>Implementation Progress and What to Expect</h2>")
    if (insertPoint !== -1) {
      contentBefore = postContent.substring(0, insertPoint)
      contentAfter = postContent.substring(insertPoint)
    }
  }

  // Structured data for Breadcrumb and BlogPosting
  const breadcrumbItems = [
    { name: 'Blog', url: 'https://www.masspension.com/blog' },
    { name: post.category, url: `https://www.masspension.com/blog?category=${encodeURIComponent(post.category)}` },
    { name: post.title, url: `https://www.masspension.com/blog/${post.id}` }
  ]

  return (
    <BlogPostClient post={post} relatedPosts={relatedPosts}>
      <div className={`container py-8 md:py-12 ${conversionCta ? "pb-24" : ""}`}>
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            {/* Structured Data for SEO */}
            <BreadcrumbStructuredData items={breadcrumbItems} />
            <BlogPostingStructuredData
              headline={post.title}
              authorName={post.author || 'Mass Pension Editorial Team'}
              datePublished={new Date(post.date).toISOString()}
              image={post.image}
              url={`https://www.masspension.com/blog/${post.id}`}
              description={post.description}
              reviewedByName={post.authorTitle || 'Editorial Reviewer'}
              dateModified={guideShowsReviewDate(post.date) ? new Date(GUIDE_REVIEW_ISO).toISOString() : new Date(post.date).toISOString()}
            />
            {Array.isArray(post.faqs) && post.faqs.length > 0 && <FAQStructuredData faqs={post.faqs} />}

            {/* Visual Breadcrumbs */}
            <Breadcrumbs
              items={[
                { label: "Blog", href: "/blog" },
                { label: post.category, href: `/blog?category=${encodeURIComponent(post.category)}` },
                { label: post.title }
              ]}
              className="mb-4"
            />

            <Link
              href="/blog"
              prefetch={true}
              className="text-muted-foreground hover:text-primary flex items-center gap-1 mb-6 transition-colors no-underline"
              scroll={false}
            >
              <ArrowLeft className="h-4 w-4" /> Back to all articles
            </Link>

            <Badge className="mb-4">{post.category}</Badge>

            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{post.title}</h1>

            <p className="text-xl text-muted-foreground mb-6">{post.description}</p>

            {conversionCta ? (
              <OrganicCalculatorConversion
                campaign={conversionCta.campaign}
                audience={conversionCta.audience}
                message={conversionCta.message}
                utmSource="organic"
                className="mb-8"
              />
            ) : organicBanner ? (
              <OrganicCalculatorBanner
                campaign={organicBanner.campaign}
                audience={organicBanner.audience}
                message={organicBanner.message}
                utmSource={organicBanner.utmSource}
                utmMedium={isMtrsChartPost ? "organic" : "internal_cta"}
                className="mb-8"
              />
            ) : null}

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{post.author}</p>
                  <p className="text-sm text-muted-foreground">{post.authorTitle}</p>
                </div>
              </div>

              <div className="flex items-center text-[15px] text-slate-600 dark:text-slate-300">
                <CalendarIcon className="mr-1 h-4 w-4" />
                {guideShowsReviewDate(post.date) ? (
                  <span>
                    <span className="font-medium text-slate-800 dark:text-slate-100">{GUIDE_REVIEW_LABEL}</span>
                    <span className="mx-2">•</span>
                    <span>Published {post.date}</span>
                  </span>
                ) : (
                  post.date
                )}
                <span className="mx-2">•</span>
                <Clock className="mr-1 h-4 w-4" /> {post.readTime}
              </div>
            </div>

            <BlogHeroImage
              src={post.image || "/images/blog/default-blog-image.svg"}
              alt={post.title}
              title={post.title}
              priority={true}
            />

            <div className="flex justify-between items-center mb-8">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag: string) => (
                  <Badge key={tag} variant="outline" className="flex items-center gap-1">
                    <Tag className="h-3 w-3" /> {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-2">
                <Button variant="ghost" size="icon" title="Share article">
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" title="Bookmark article">
                  <Bookmark className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Compact Calculator CTA */}
          {(!organicBanner || isTeacherPost) && !conversionCta && (
            <div className="mb-8">
              <CalculatorCTA
                variant="compact"
                href={isTeacherPost ? teacherCalculatorHref : "/calculator"}
                audience={isTeacherPost ? "teachers" : "state"}
                slug={post.id}
              />
            </div>
          )}

          {/* Wrap the article and table of contents in a flex container */}
          <div className="flex flex-col lg:flex-row">
            {/* Article Content */}
            <article className="blog-content mb-12 flex-grow">
              {/* First part of content */}
              <div dangerouslySetInnerHTML={{ __html: contentBefore }} />

              {/* Insert timeline for SSFA post */}
              {isSSFAPost && <WepGpoTimeline />}

              {/* Rest of content */}
              {contentAfter && <div dangerouslySetInnerHTML={{ __html: contentAfter }} />}
            </article>

            {/* Table of Contents */}
            <TableOfContents />
          </div>

          {/* $39 report CTA (routes through the free calculator) */}
          <div className="mb-12">
            <ReportCTA
              href={
                post.id === "massachusetts-state-retirement-pay-dates-2026" ||
                post.id === "massachusetts-state-retirement-pay-dates-2027"
                  ? "/calculator"
                  : isTeacherPost
                    ? teacherCalculatorHref
                    : "/calculator"
              }
              audience={isTeacherPost ? "teachers" : "state"}
              slug={post.id}
            />
          </div>

          {/* AdSense Ad for Free Users */}
          <div className="mb-12">
            <ResponsiveAd className="flex justify-center" />
            <PremiumAlternative />
          </div>



          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold mb-6">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <div key={relatedPost.id} className="border rounded-lg overflow-hidden h-full flex flex-col">
                    <RelatedPostImage
                      src={relatedPost.image || "/images/blog/default-blog-image.svg"}
                      alt={relatedPost.title}
                      title={relatedPost.title}
                    />
                    <div className="p-4 flex flex-col flex-grow">
                      <Badge variant="outline" className="mb-2 w-fit">
                        {relatedPost.category}
                      </Badge>
                      <h3 className="font-semibold mb-2 text-sm leading-tight">
                        <Link
                          href={`/blog/${relatedPost.id}`}
                          className="hover:text-primary transition-colors"
                          prefetch={true}
                        >
                          {relatedPost.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 flex-grow">
                        {relatedPost.description}
                      </p>
                      <div className="flex items-center text-xs text-muted-foreground mt-2 pt-2 border-t">
                        <CalendarIcon className="mr-1 h-3 w-3" /> {relatedPost.date}
                        <span className="mx-2">•</span>
                        <Clock className="mr-1 h-3 w-3" /> {relatedPost.readTime}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comments Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">Comments</h2>
            <div className="space-y-6">
              <div className="border rounded-lg p-6 bg-muted/30">
                <p className="text-muted-foreground text-center">
                  Comments are currently disabled. For questions about your Massachusetts state pension, please{" "}
                  <Link href="/contact" className="text-primary hover:underline">
                    contact us
                  </Link>{" "}
                  or use our{" "}
                  <Link href="/calculator" className="text-primary hover:underline">
                    pension calculator
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Stay Updated on Massachusetts Pension News</h3>
            <p className="text-muted-foreground mb-4">
              Get the latest updates on Massachusetts state pension benefits, policy changes, and retirement planning
              tips delivered to your inbox.
            </p>
            <NewsletterSignup variant="inline" />
            <p className="text-xs text-muted-foreground mt-2">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </BlogPostClient>
  )
}

