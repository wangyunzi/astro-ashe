import manifest from "./image-previews.json" with { type: "json" };

export function imagePreview(src) {
  if (typeof src !== "string" || !src) return null;
  let key = src;
  if (!Object.hasOwn(manifest, key)) {
    try { key = decodeURI(src); } catch { return null; }
  }
  const entry = Object.hasOwn(manifest, key) ? manifest[key] : null;
  if (!entry?.variants?.length) return null;
  return {
    src: entry.variants.at(-1).path,
    smallSrc: entry.variants[0].path,
    srcset: entry.variants.map(({ path, width }) => `${path} ${width}w`).join(", "),
    width: entry.width,
    height: entry.height
  };
}

function visit(node, callback, parent) {
  if (!node || typeof node !== "object") return;
  callback(node, parent);

  if (Array.isArray(node.children)) {
    node.children.forEach((child) => visit(child, callback, node));
  }
}

export default function rehypeImageLoading() {
  return (tree) => {
    visit(tree, (node, parent) => {
      if (node.type !== "element" || node.tagName !== "img") {
        return;
      }

      node.properties = node.properties || {};
      node.properties.loading = node.properties.loading || "lazy";
      node.properties.decoding = node.properties.decoding || "async";

      const props = node.properties;
      const original = props.src;
      if (!original || props.srcSet != null || props.srcset != null || props.sizes != null ||
          props.dataSrc != null || props.dataSrcset != null || props.dataOriginalSrc != null ||
          parent?.tagName === "picture") return;

      const preview = imagePreview(original);
      if (!preview) return;
      props.src = preview.src;
      props.srcSet = preview.srcset;
      props.sizes = "(max-width: 680px) calc(100vw - 2rem), 40rem";
      props.dataOriginalSrc = original;
      if (props.width == null && props.height == null && !props.style) {
        props.width = preview.width;
        props.height = preview.height;
      }
    });
  };
}
