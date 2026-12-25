import type { Metadata } from "next";
import Link from "next/link";
import TextPage from "@/components/TextPage";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use - Using Our Free Online Tools | SmallDevTool",
  description:
    "The terms for using SmallDevTool: what you may do with the tools and results, what is not allowed, and what you should check before relying on a result.",
  path: "/terms"
});

export default function TermsPage() {
  return (
    <TextPage
      title="Terms of Use"
      description="By using this website you agree to the following terms."
      path="/terms"
      crumb="Terms of Use"
      updated="25 December 2026"
      sections={[
        {
          heading: "Using the tools",
          body: (
            <p>
              You may use the free tools for private and commercial work. The tools are provided as they are. We may
              change, limit or remove a tool, and we do not promise that the site is always available or free of errors.
            </p>
          )
        },
        {
          heading: "Your content",
          body: (
            <p>
              Your files and text remain yours, and we claim no rights to your results. Use only content that you are
              allowed to use, and make sure that processing it here does not break a law, a contract or somebody
              else&apos;s rights. The <Link href="/privacy">privacy policy</Link> explains how your content is handled.
            </p>
          )
        },
        {
          heading: "What is not allowed",
          body: (
            <ul>
              <li>Illegal content, malware, or content that harms other people.</li>
              <li>Using generated names, addresses or emails for fraud or to pretend to be someone else.</li>
              <li>Checking or scanning systems in a way that disturbs their operation.</li>
              <li>Overloading the service with automated requests, or trying to get around its limits.</li>
            </ul>
          )
        },
        {
          heading: "Check your results",
          body: (
            <p>
              Tools can be wrong, and conversions can lose formatting. Keep your original files and check every result
              before you rely on it. More details are in the <Link href="/disclaimer">disclaimer</Link>.
            </p>
          )
        },
        {
          heading: "Liability",
          body: (
            <p>
              To the extent the law allows, we are not liable for losses that result from using the website, its tools or
              its results. Nothing in these terms limits rights that you have as a consumer under mandatory law.
            </p>
          )
        },
        {
          heading: "Changes and contact",
          body: (
            <p>
              We may update these terms. The date above shows the latest version. Questions?{" "}
              <Link href="/contact">Contact us</Link>.
            </p>
          )
        }
      ]}
    />
  );
}
