import { siteConfig } from "@/config/site";

type StructuredDataProps = {
  pageUrl: string;
  title: string;
  description: string;
  category?: string;
  itemNames?: string[];
};

export function StructuredData({ pageUrl, title, description, category, itemNames }: StructuredDataProps) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      ...(category ? [{
        "@type": "ListItem",
        position: 2,
        name: title,
        item: pageUrl,
      }] : []),
    ],
  };

  const schemas: object[] = [organization, website, breadcrumb];

  if (category) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${pageUrl}/#collection`,
      url: pageUrl,
      name: title,
      description,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
    });

    if (itemNames?.length) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: itemNames.map((name, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
        })),
      });
    }
  }

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
