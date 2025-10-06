import { getProject } from '@/lib/mdx';
import Link from 'next/link';

interface Props { params: { slug: string } }

export default async function ProjectPage({ params }: Props) {
  const MDXComponent = await getProject(params.slug);
  if (!MDXComponent) {
    return (
      <article className="prose dark:prose-invert max-w-none">
        <h1>Project not found</h1>
        <p>We couldn&apos;t find <code>{params.slug}</code>. Check the URL or go back to the <Link href="/projects">projects</Link> page.</p>
      </article>
    );
  }
  return (
    <article className="prose dark:prose-invert max-w-none">
      <MDXComponent />
    </article>
  );
}
