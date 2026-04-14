import { MDXRemote } from 'next-mdx-remote/rsc';
import { mdxComponents } from './MDXComponents';

interface MDXRendererProps {
  readonly source: string;
}

// Server Component — MDXRemote from /rsc renders MDX server-side.
// This allows async Server Components (like CodeBlock/Shiki) in the component map.
export default function MDXRenderer({ source }: MDXRendererProps): React.JSX.Element {
  return (
    <div className="prose prose-zinc max-w-none dark:prose-invert">
      <MDXRemote source={source} components={mdxComponents} />
    </div>
  );
}
