/**
 * JSON-LD Schema Generators for SEO/AEO
 * Generates structured data for Google, Bing, and AI answer engines
 */

import { business, services } from '@data/business';

// Types for schema generation
interface BreadcrumbItem {
  name: string;
  url: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface ServiceSchemaOptions {
  name: string;
  description: string;
  url: string;
  image?: string;
  priceRange?: string;
}

/**
 * Generate LocalBusiness schema (Plumber type)
 * Core schema for local SEO - appears on every page
 */
export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Plumber',
    '@id': `${business.website}/#organization`,
    name: business.name,
    legalName: business.legalName,
    description: business.description,
    url: business.website,
    telephone: business.phone.raw,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    openingHoursSpecification: business.hours.openingHoursSpecification,
    areaServed: business.serviceAreas.map((area) => ({
      '@type': 'City',
      name: `${area.name}, ${area.state}`,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Plumbing Services',
      itemListElement: services.map((service, index) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.shortDescription,
        },
        position: index + 1,
      })),
    },
    sameAs: [
      business.social.facebook,
      business.social.instagram,
      business.social.tiktok,
      business.social.youtube,
    ],
    priceRange: '$$',
    paymentAccepted: 'Cash, Credit Card, Check',
    currenciesAccepted: 'USD',
  };
}

/**
 * Generate WebSite schema
 * Helps search engines understand site structure
 */
export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${business.website}/#website`,
    url: business.website,
    name: business.name,
    description: business.description,
    publisher: {
      '@id': `${business.website}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${business.website}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Generate WebPage schema
 */
export function generateWebPageSchema(options: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${options.url}/#webpage`,
    url: options.url,
    name: options.title,
    description: options.description,
    isPartOf: {
      '@id': `${business.website}/#website`,
    },
    about: {
      '@id': `${business.website}/#organization`,
    },
    datePublished: options.datePublished || '2024-01-01',
    dateModified: options.dateModified || new Date().toISOString().split('T')[0],
    inLanguage: 'en-US',
  };
}

/**
 * Generate Service schema for individual service pages
 */
export function generateServiceSchema(options: ServiceSchemaOptions) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${options.url}/#service`,
    name: options.name,
    description: options.description,
    url: options.url,
    provider: {
      '@id': `${business.website}/#organization`,
    },
    areaServed: business.serviceAreas.map((area) => ({
      '@type': 'City',
      name: `${area.name}, ${area.state}`,
    })),
    serviceType: options.name,
    ...(options.image && { image: options.image }),
    ...(options.priceRange && { priceRange: options.priceRange }),
  };
}

/**
 * Generate BreadcrumbList schema
 * Improves navigation understanding for search engines
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generate FAQPage schema
 * Critical for AEO - helps AI engines extract Q&A content
 */
export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Combine multiple schemas into a single graph
 * Use this for pages that need multiple schema types
 */
export function combineSchemas(...schemas: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': schemas.map(({ '@context': _, ...schema }) => schema),
  };
}

/**
 * Serialize schema to JSON-LD script tag content
 */
export function serializeSchema(schema: Record<string, unknown>): string {
  return JSON.stringify(schema, null, 0);
}

/**
 * Generate Speakable schema for AEO/Voice Search
 * Identifies content optimized for text-to-speech and voice assistants
 * Critical for Google Assistant, Alexa, and AI answer engines
 */
export function generateSpeakableSchema(options: {
  url: string;
  headline: string;
  cssSelectors?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${options.url}/#speakable`,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: options.cssSelectors || [
        '.speakable-intro',
        '.speakable-summary',
        'h1',
        '.hero__description',
      ],
    },
    url: options.url,
    name: options.headline,
  };
}

/**
 * Generate HowTo schema for service process pages
 * Enables rich results showing step-by-step instructions
 */
export function generateHowToSchema(options: {
  name: string;
  description: string;
  totalTime?: string; // ISO 8601 duration format (PT30M = 30 minutes)
  estimatedCost?: { currency: string; value: string };
  steps: Array<{
    name: string;
    text: string;
    image?: string;
  }>;
  tools?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: options.name,
    description: options.description,
    ...(options.totalTime && { totalTime: options.totalTime }),
    ...(options.estimatedCost && {
      estimatedCost: {
        '@type': 'MonetaryAmount',
        currency: options.estimatedCost.currency,
        value: options.estimatedCost.value,
      },
    }),
    ...(options.tools && {
      tool: options.tools.map((tool) => ({
        '@type': 'HowToTool',
        name: tool,
      })),
    }),
    step: options.steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      ...(step.image && { image: step.image }),
    })),
  };
}

/**
 * Generate AggregateRating schema
 * Shows star ratings in search results - major CTR boost
 */
export function generateAggregateRatingSchema(options: {
  ratingValue: number;
  reviewCount: number;
  bestRating?: number;
  worstRating?: number;
}) {
  return {
    '@type': 'AggregateRating',
    ratingValue: options.ratingValue,
    reviewCount: options.reviewCount,
    bestRating: options.bestRating || 5,
    worstRating: options.worstRating || 1,
  };
}

/**
 * Generate Review schema
 * Individual reviews for testimonials section
 */
export function generateReviewSchema(options: {
  author: string;
  reviewBody: string;
  ratingValue: number;
  datePublished: string;
}) {
  return {
    '@type': 'Review',
    author: {
      '@type': 'Person',
      name: options.author,
    },
    reviewBody: options.reviewBody,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: options.ratingValue,
      bestRating: 5,
      worstRating: 1,
    },
    datePublished: options.datePublished,
  };
}

/**
 * Generate LocalBusiness with AggregateRating
 * Enhanced version for pages displaying reviews
 */
export function generateLocalBusinessWithRatingSchema(rating: {
  ratingValue: number;
  reviewCount: number;
}) {
  const baseSchema = generateLocalBusinessSchema();
  return {
    ...baseSchema,
    aggregateRating: generateAggregateRatingSchema(rating),
  };
}

/**
 * Generate Product schema for services with pricing
 * Enables price display in search results
 */
export function generateServiceProductSchema(options: {
  name: string;
  description: string;
  url: string;
  image?: string;
  priceRange: { min: number; max: number };
  rating?: { value: number; count: number };
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${options.url}/#product`,
    name: options.name,
    description: options.description,
    url: options.url,
    ...(options.image && { image: options.image }),
    brand: {
      '@type': 'Brand',
      name: business.name,
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: options.priceRange.min,
      highPrice: options.priceRange.max,
      offerCount: 1,
      availability: 'https://schema.org/InStock',
      seller: {
        '@id': `${business.website}/#organization`,
      },
    },
    ...(options.rating && {
      aggregateRating: generateAggregateRatingSchema({
        ratingValue: options.rating.value,
        reviewCount: options.rating.count,
      }),
    }),
  };
}

/**
 * Generate VideoObject schema for video content
 * Enables video rich results
 */
export function generateVideoSchema(options: {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  duration?: string; // ISO 8601
  contentUrl?: string;
  embedUrl?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: options.name,
    description: options.description,
    thumbnailUrl: options.thumbnailUrl,
    uploadDate: options.uploadDate,
    ...(options.duration && { duration: options.duration }),
    ...(options.contentUrl && { contentUrl: options.contentUrl }),
    ...(options.embedUrl && { embedUrl: options.embedUrl }),
  };
}
