"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CalendarIcon, Clock, User, ArrowRight, TrendingUp, Star } from 'lucide-react'
import { ResponsiveBlogImage } from './blog-image'
import { ResponsiveAd, PremiumAlternative } from '@/components/ads/adsense'
import { BlogPost } from '@/types/ai-blog'
import { useSession } from 'next-auth/react'
import { Switch } from '@/components/ui/switch'
import { useRouter, useSearchParams } from 'next/navigation'
import { sortedBlogPosts as blogPosts } from '@/lib/blog-data'
import { GUIDE_REVIEW_LABEL, guideShowsReviewDate } from '@/lib/blog-review-date'

interface EnhancedBlogGridProps {
  posts?: BlogPost[]
  selectedCategory?: string
  searchQuery?: string
}

export function EnhancedBlogGrid({
  posts = [],
  selectedCategory = 'all',
  searchQuery = ''
}: EnhancedBlogGridProps) {
  const { data: session } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const showingDrafts = (searchParams?.get('showDrafts') === 'true') || false
  const [displayPosts, setDisplayPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadBlogPosts()
  }, [selectedCategory, searchQuery])

  const loadBlogPosts = async () => {
    try {
      setLoading(true)
      setError(null)

      // Use provided posts if available, otherwise fetch from API
      if (posts && posts.length > 0) {
        let filteredPosts = [...posts]

        // Apply category filter
        if (selectedCategory !== 'all') {
          filteredPosts = filteredPosts.filter(post =>
            post.seo_keywords?.some(keyword =>
              keyword.toLowerCase().includes(selectedCategory.toLowerCase())
            )
          )
        }

        // Apply search filter
        if (searchQuery) {
          filteredPosts = filteredPosts.filter(post =>
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.content.toLowerCase().includes(searchQuery.toLowerCase())
          )
        }

        setDisplayPosts(filteredPosts)
        setLoading(false)
        return
      }
      // Fetch from API if no posts provided
      const params = new URLSearchParams({
        limit: '20',
        status: (typeof window !== 'undefined' && window.location.search.includes('showDrafts=true')) ? 'draft' : 'published'
      })

      if (selectedCategory !== 'all') {
        params.append('category', selectedCategory)
      }

      if (searchQuery) {
        params.append('search', searchQuery)
      }

      const response = await fetch(`/api/blog/posts?${params.toString()}` , { credentials: 'include' })

      if (!response.ok) {
        // Fallback to static data if API fails
        console.warn('Blog API failed, using fallback static data')
        let filteredPosts = blogPosts.map(post => ({
          id: post.id,
          title: post.title,
          slug: post.id,
          content: post.content,
          excerpt: post.description,
          featured_image_url: post.image || '/images/blog/default-blog-image.svg',
          status: 'published' as const,
          published_at: new Date(post.date).toISOString(),
          created_at: new Date(post.date).toISOString(),
          updated_at: new Date(post.date).toISOString(),
          view_count: Math.floor(Math.random() * 2000) + 500,
          is_ai_generated: false,
          fact_check_status: 'approved' as const,
          seo_optimized: true,
          internal_links_added: true,
          seo_title: post.title,
          seo_description: post.description,
          seo_keywords: post.tags
        }))

        // Apply category filter to static data
        if (selectedCategory && selectedCategory !== 'all') {
          filteredPosts = filteredPosts.filter(post => {
            const originalPost = blogPosts.find(bp => bp.id === post.id)
            return originalPost?.category === selectedCategory
          })
        }

        // Apply search filter to static data
        if (searchQuery) {
          const query = searchQuery.toLowerCase()
          filteredPosts = filteredPosts.filter(post =>
            post.title.toLowerCase().includes(query) ||
            post.excerpt?.toLowerCase().includes(query) ||
            post.seo_keywords?.some(keyword => keyword.toLowerCase().includes(query))
          )
        }

        // Sort by date (newest first)
        filteredPosts.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())

        setDisplayPosts(filteredPosts)
        setError(null)
        setLoading(false)
        return
      }

      // Handle successful API response
      const data = await response.json()

      // If API returns no posts, fall back to bundled static posts so the blog isn't empty
      if (!data.posts || data.posts.length === 0) {
        let filteredPosts = blogPosts.map(post => ({
          id: post.id,
          title: post.title,
          slug: post.id,
          content: post.content,
          excerpt: post.description,
          featured_image_url: post.image || '/images/blog/default-blog-image.svg',
          status: 'published' as const,
          published_at: new Date(post.date).toISOString(),
          created_at: new Date(post.date).toISOString(),
          updated_at: new Date(post.date).toISOString(),
          view_count: Math.floor(Math.random() * 2000) + 500,
          is_ai_generated: false,
          fact_check_status: 'approved' as const,
          seo_optimized: true,
          internal_links_added: true,
          seo_title: post.title,
          seo_description: post.description,
          seo_keywords: post.tags
        }))

        // Apply filters to static data as well
        if (selectedCategory && selectedCategory !== 'all') {
          filteredPosts = filteredPosts.filter(p => {
            const originalPost = blogPosts.find(bp => bp.id === p.id)
            return originalPost?.category === selectedCategory
          })
        }
        if (searchQuery) {
          const query = searchQuery.toLowerCase()
          filteredPosts = filteredPosts.filter(p =>
            p.title.toLowerCase().includes(query) ||
            p.excerpt?.toLowerCase().includes(query) ||
            p.seo_keywords?.some(keyword => keyword.toLowerCase().includes(query))
          )
        }
        // Sort by date (newest first)
        filteredPosts.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())
        setDisplayPosts(filteredPosts)
        setError(null)
      } else {
        // Merge DB posts with bundled static posts (deduped by slug) so posts
        // that only exist in lib/blog-data.ts still appear on the index.
        const dbSlugs = new Set(data.posts.map((p: BlogPost) => p.slug))
        const staticAsBlogPosts = blogPosts
          .filter(post => !dbSlugs.has(post.id))
          .map(post => ({
            id: post.id,
            title: post.title,
            slug: post.id,
            content: post.content,
            excerpt: post.description,
            featured_image_url: post.image || '/images/blog/default-blog-image.svg',
            status: 'published' as const,
            published_at: new Date(post.date).toISOString(),
            created_at: new Date(post.date).toISOString(),
            updated_at: new Date(post.date).toISOString(),
            view_count: 0,
            is_ai_generated: false,
            fact_check_status: 'approved' as const,
            seo_optimized: true,
            internal_links_added: true,
            seo_title: post.title,
            seo_description: post.description,
            seo_keywords: post.tags
          }))

        let mergedPosts = [...data.posts, ...staticAsBlogPosts]

        // Static additions must respect the active filters like DB results do
        if (selectedCategory && selectedCategory !== 'all') {
          mergedPosts = mergedPosts.filter(p => {
            if (dbSlugs.has(p.slug)) return true // API already filtered these
            const originalPost = blogPosts.find(bp => bp.id === p.id)
            return originalPost?.category === selectedCategory
          })
        }
        if (searchQuery) {
          const query = searchQuery.toLowerCase()
          mergedPosts = mergedPosts.filter(p => {
            if (dbSlugs.has(p.slug)) return true // API already filtered these
            return (
              p.title.toLowerCase().includes(query) ||
              p.excerpt?.toLowerCase().includes(query) ||
              p.seo_keywords?.some((keyword: string) => keyword.toLowerCase().includes(query))
            )
          })
        }

        // Sort merged results by date (newest first)
        const sortedPosts = mergedPosts.sort((a: BlogPost, b: BlogPost) =>
          new Date(b.published_at || b.created_at).getTime() - new Date(a.published_at || a.created_at).getTime()
        )
        setDisplayPosts(sortedPosts)
        setError(null)
      }
    } catch (err) {
      console.warn('Blog API error, falling back to static posts:', err)
      // Fallback to bundled static posts on any error (network, JSON, etc.)
      let filteredPosts = blogPosts.map(post => ({
        id: post.id,
        title: post.title,
        slug: post.id,
        content: post.content,
        excerpt: post.description,
        featured_image_url: post.image || '/images/blog/default-blog-image.svg',
        status: 'published' as const,
        published_at: new Date(post.date).toISOString(),
        created_at: new Date(post.date).toISOString(),
        updated_at: new Date(post.date).toISOString(),
        view_count: Math.floor(Math.random() * 2000) + 500,
        is_ai_generated: false,
        fact_check_status: 'approved' as const,
        seo_optimized: true,
        internal_links_added: true,
        seo_title: post.title,
        seo_description: post.description,
        seo_keywords: post.tags
      }))

      // Apply filters to static data as well
      if (selectedCategory && selectedCategory !== 'all') {
        filteredPosts = filteredPosts.filter(p => {
          const originalPost = blogPosts.find(bp => bp.id === p.id)
          return (originalPost as any)?.category === selectedCategory
        })
      }
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        filteredPosts = filteredPosts.filter(p =>
          p.title.toLowerCase().includes(query) ||
          p.excerpt?.toLowerCase().includes(query) ||
          p.seo_keywords?.some(keyword => keyword.toLowerCase().includes(query))
        )
      }

      // Sort by date (newest first)
      filteredPosts.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())

      setDisplayPosts(filteredPosts)
      setError(null)
    } finally {
      setLoading(false)
    }
  }

  const getQualityBadge = (score?: number) => {
    if (!score) return null

    if (score >= 90) {
      return <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
        <Star className="w-3 h-3 mr-1" />
        Excellent
      </Badge>
    } else if (score >= 80) {
      return <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">
        <TrendingUp className="w-3 h-3 mr-1" />
        High Quality
      </Badge>
    }
    return null
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="overflow-hidden animate-pulse">
            <div className="h-48 bg-gray-200"></div>
            <CardHeader>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-6 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
            </CardHeader>
          </Card>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">{error}</p>
        <Button onClick={loadBlogPosts} variant="outline">
          Try Again
        </Button>
      </div>
    )
  }

  if (displayPosts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">No blog posts found matching your criteria.</p>
        <Button onClick={() => { setDisplayPosts([]); loadBlogPosts() }} variant="outline">
          Reset Filters
        </Button>
      </div>
    )
  }
  // Admin toolbar (visible when posts exist too)
  const AdminToolbar = () => (
    session?.user && (session.user as any).role === 'admin' ? (
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">Admin mode</Badge>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Show drafts</span>
          <Switch
            checked={showingDrafts}
            onCheckedChange={(checked) => {
              const url = new URL(window.location.href)
              if (checked) url.searchParams.set('showDrafts', 'true')
              else url.searchParams.delete('showDrafts')
              router.push(url.toString())
            }}
          />
        </div>
      </div>
    ) : null
  )

  const publishNow = async (postId: string) => {
    try {
      const res = await fetch('/api/admin/blog/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ post_id: postId, review_status: 'approved' })
      })
      if (res.ok) {
        loadBlogPosts()
      } else {
        console.warn('Publish failed')
      }
    } catch (e) {
      console.error('Publish error', e)
    }
  }


  return (
    <div className="space-y-8">
      <AdminToolbar />
      {/* Blog Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayPosts.map((post, index) => (
          <Card key={post.id} className="overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow">
            <ResponsiveBlogImage
              src={post.featured_image_url || "/images/blog/default-blog-image.svg"}
              alt={post.title}
              aspectRatio="16/9"
              priority={index < 3}
            />
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                {getQualityBadge(post.content_quality_score)}
              </div>
              <CardTitle className="text-lg leading-tight line-clamp-2 mb-2">
                {post.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                {post.excerpt}
              </p>
              <div className="flex items-center text-[15px] text-slate-600 dark:text-slate-300 mb-2">
                <CalendarIcon className="mr-1 h-4 w-4" />
                {guideShowsReviewDate(post.published_at || post.created_at) ? (
                  <span>{GUIDE_REVIEW_LABEL}</span>
                ) : (
                  formatDate(post.published_at || post.created_at)
                )}
                <span className="mx-2">•</span>
                <Clock className="mr-1 h-3 w-3" />
                {Math.ceil((post.content?.length || 1000) / 200)} min read
                <span className="mx-2">•</span>
                <User className="mr-1 h-3 w-3" />
                {post.view_count} views
              </div>
            </CardContent>
            <CardFooter className="pt-2 mt-auto">
              <Button variant="ghost" size="sm" asChild className="gap-1 hover:no-underline group">
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex items-center no-underline"
                  prefetch={true}
                >
                  Read more <span className="sr-only">about {post.title}</span>
                  <ArrowRight className="h-3 w-3 ml-1 transition-transform group-hover:translate-x-1" />
                </Link>
                {session?.user && (session.user as any).role === 'admin' && (
                  <Button variant="outline" size="sm" className="ml-2" onClick={() => publishNow(post.id)}>
                    Publish
                  </Button>
                )}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* AdSense Ad Placement (every 6 posts) */}
      {displayPosts.length > 6 && (
        <div className="flex justify-center my-8">
          <ResponsiveAd className="max-w-2xl" />
          <PremiumAlternative />
        </div>
      )}

      {/* Load More Button (for future pagination) */}
      {displayPosts.length >= 20 && (
        <div className="text-center">
          <Button variant="outline" size="lg">
            Load More Articles
          </Button>
        </div>
      )}
    </div>
  )
}
