import { absoluteUrl } from './site';

type SchemaType =
  | 'WebPage'
  | 'AboutPage'
  | 'CollectionPage'
  | 'ProfilePage'
  | 'FAQPage'
  | 'ContactPage';

interface PageSchemaInput {
  name: string;
  description: string;
  path: string;
  type?: SchemaType;
  breadcrumb?: { name: string; path: string }[];
}

export function pageSchema({
  name,
  description,
  path,
  type = 'WebPage',
  breadcrumb,
}: PageSchemaInput): Record<string, unknown>[] {
  const url = absoluteUrl(path);
  const graph: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': type,
      '@id': `${url}#webpage`,
      url,
      name,
      description,
      isPartOf: { '@id': absoluteUrl('/#website') },
      about: { '@id': absoluteUrl('/#church') },
      inLanguage: 'en-MY',
    },
  ];

  if (breadcrumb?.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumb.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      })),
    });
  }

  return graph;
}
