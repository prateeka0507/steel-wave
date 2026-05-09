import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { SeoStructuredData } from "@/components/SeoStructuredData";
import { Services } from "@/components/Services";
import { Showcase } from "@/components/Showcase";
import { Testimonials } from "@/components/Testimonials";
import { Workflow } from "@/components/Workflow";
import {
  absoluteUrl,
  DEFAULT_DESCRIPTION,
  KEYWORDS,
  LOGO_ALT,
  LOGO_PATH,
  SITE_NAME,
} from "@/config/seo";

const pageTitle = `${SITE_NAME} — Tekla Training & Structural Steel Detailing | Trichy`;

export const Route = createFileRoute("/")({
  head: () => {
    const canonical = absoluteUrl("/");
    const ogImage = absoluteUrl(LOGO_PATH);

    const meta: Array<{ title?: string; name?: string; property?: string; content?: string }> = [
      { title: pageTitle },
      { name: "description", content: DEFAULT_DESCRIPTION },
      { name: "keywords", content: KEYWORDS },
      { name: "author", content: SITE_NAME },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "googlebot", content: "index, follow" },
      { name: "format-detection", content: "telephone=yes" },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: DEFAULT_DESCRIPTION },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: DEFAULT_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_IN" },
    ];

    if (ogImage) {
      meta.push(
        { property: "og:image", content: ogImage },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:alt", content: LOGO_ALT },
        { name: "twitter:image", content: ogImage },
        { name: "twitter:image:alt", content: LOGO_ALT },
      );
    }
    if (canonical) {
      meta.push({ property: "og:url", content: canonical });
    }

    const links: Array<{ rel: string; href: string }> = [];
    if (canonical) links.push({ rel: "canonical", href: canonical });

    return { meta, links };
  },
  component: Index,
});

function Index() {
  return (
    <div className="relative">
      <SeoStructuredData />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Workflow />
      <Showcase />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
