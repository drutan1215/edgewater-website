/** Rehype plugin: prefix root-relative links in Markdown with the site base path. */
export default function rehypeBaseLinks({ base = '/' } = {}) {
  const prefix = base.replace(/\/+$/, '');
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a' && typeof node.properties?.href === 'string') {
      const h = node.properties.href;
      if (prefix && h.startsWith('/') && !h.startsWith('//') && !h.startsWith(prefix + '/')) node.properties.href = prefix + h;
    }
    (node.children || []).forEach(walk);
  };
  return (tree) => walk(tree);
}
