import { projects } from "@/data";
import { origin } from "@/site";
export default function sitemap() {
  return [
    { url: origin + "/" },
    ...projects.map((p) => ({ url: origin + "/projects/" + p.slug })),
  ];
}
