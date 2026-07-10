import type { Options } from "rehype-pretty-code";
import remarkGfm from "remark-gfm";

export const rehypePrettyCodeOptions: Options = {
  theme: {
    light: "github-light",
    dark: "one-dark-pro",
  },
  keepBackground: false,
  defaultLang: "plaintext",
  onVisitLine(node) {
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }];
    }
  },
  onVisitHighlightedLine(node) {
    node.properties.className = ["line--highlighted"];
  },
  onVisitHighlightedChars(node) {
    node.properties.className = ["word--highlighted"];
  },
};

export const mdxRemarkPlugins = [remarkGfm];

const R2_CUSTOM_DOMAIN = process.env.R2_CUSTOM_DOMAIN || "";

function proxiedSrc(src: string | Blob | undefined): string | undefined {
  if (!src || typeof src !== "string" || !R2_CUSTOM_DOMAIN) return typeof src === "string" ? src : undefined;
  if (src.startsWith(`https://${R2_CUSTOM_DOMAIN}/`)) {
    return `/api/image-proxy?url=${encodeURIComponent(src)}`;
  }
  return src;
}

export const mdxComponents = {
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...props} src={proxiedSrc(props.src)} alt={props.alt || ""} loading="lazy" decoding="async" />
  ),
};
