import Head from "next/head";
import { businessSchema, site } from "../lib/site";

export default function Seo() {
  return (
    <Head>
      <title>{site.title}</title>
      <meta name="description" content={site.description} />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <link rel="canonical" href={site.url} />
      <link rel="icon" type="image/png" href="/logo-1@2x.png" />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_CA" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={site.title} />
      <meta property="og:description" content={site.description} />
      <meta property="og:url" content={site.url} />
      <meta property="og:image" content={site.image} />
      <meta property="og:image:alt" content="Englehart Laundry Boutique" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={site.title} />
      <meta name="twitter:description" content={site.description} />
      <meta name="twitter:image" content={site.image} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
    </Head>
  );
}
