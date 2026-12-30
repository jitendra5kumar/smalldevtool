import type { Metadata } from "next";
import Link from "next/link";
import TextPage from "@/components/TextPage";
import { buildPageMetadata } from "@/lib/seo";
import { tools } from "@/lib/tools";

export const metadata: Metadata = buildPageMetadata({
  title: "Is SmallDevTool Free? Pricing and Limits Explained",
  description: "All tools on SmallDevTool are free, with no account and no paid plan. See the file size limits and how many runs per minute are possible.",
  path: "/pricing",
  imageAlt: "SmallDevTool pricing"
});

export default function PricingPage() {
  return (
    <TextPage
      title="SmallDevTool is free"
      description={`All ${tools.length} tools cost nothing. There is no paid plan, no trial and no account.`}
      path="/pricing"
      crumb="Pricing"
      sections={[
        {
          heading: "What you get",
          body: (
            <ul>
              <li>Every tool on the site, with all of its options.</li>
              <li>Files without a watermark.</li>
              <li>No registration and no payment details.</li>
            </ul>
          )
        },
        {
          heading: "Which limits apply",
          body: (
            <>
              <ul>
                <li>Tools that work in your browser accept files up to 50 MB and have no limit on the number of runs.</li>
                <li>Tools that need our server accept files up to about 3.3 MB, because our hosting limits the size of a request.</li>
                <li>Server tools allow a limited number of runs per minute for each visitor, so that they stay available for everyone.</li>
              </ul>
              <p>Every tool page says whether the tool runs in your browser or on our server, and lists its own limits.</p>
            </>
          )
        },
        {
          heading: "Need something else?",
          body: (
            <p>
              Tell us which tool or limit is missing on the <Link href="/contact">contact page</Link>.
            </p>
          )
        }
      ]}
    />
  );
}
