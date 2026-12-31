declare module 'virtual:blog-guides' {
  const guides: Record<string, { slug: string; title: string }[]>;
  export default guides;
}
