import type { MetadataRoute } from "next";
import { site } from "./site";
import { themes } from "@/lib/themes";

export const dynamic = "force-static";

// 新しいURLだけ（旧サイトのURLは 410 のまま載せない）。送信は公開日に行う
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...themes.filter((t) => t.published).map((t) => `/nayami/${t.slug}/`), "/unei/", "/henshu-hoshin/", "/kojin-joho/"];
  return paths.map((p) => ({ url: site.url + p, lastModified: "2026-12-26" }));
}
