export async function getProject(slug: string) {
  try {
    const mod = await import(`@/content/projects/${slug}.mdx`);
    return mod.default;
  } catch {
    return null;
  }
}

export async function getBlogPost(slug: string) {
  try {
    const mod = await import(`@/content/blog/${slug}.mdx`);
    return mod.default;
  } catch {
    return null;
  }
}
