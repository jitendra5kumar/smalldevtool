import type { Metadata } from "next";
import Link from "next/link";
import TextPage from "@/components/TextPage";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Disclaimer - What Our Tools Can and Cannot Do | SmallDevTool",
  description:
    "Important notes on calculators, AI text, SEO estimates, security tools and official photo sizes on SmallDevTool, and when to ask an expert instead.",
  path: "/disclaimer"
});

export default function DisclaimerPage() {
  return (
    <TextPage
      title="Disclaimer"
      description="The tools and guides on this site give general help. They do not replace professional advice."
      path="/disclaimer"
      crumb="Disclaimer"
      updated="25 December 2026"
      sections={[
        {
          heading: "Calculators",
          body: (
            <p>
              Results of the loan, percentage, discount, age and date tools are estimates based on what you enter. They are
              not financial or legal advice. Ask your lender or the responsible organisation for binding figures.
            </p>
          )
        },
        {
          heading: "Generated text and names",
          body: (
            <p>
              Text, titles, names and hashtags may be created by an AI service or from templates. They can be wrong,
              unsuitable or similar to existing content. Check facts, trademarks and domains before you use them.
            </p>
          )
        },
        {
          heading: "SEO tools",
          body: (
            <p>
              Scores, densities and ranking positions are rough guides. They do not come from Google and do not predict
              rankings.
            </p>
          )
        },
        {
          heading: "Text comparison",
          body: (
            <p>
              The plagiarism checker compares only the texts you paste. Its result is not proof that a text is original or
              copied.
            </p>
          )
        },
        {
          heading: "Security and network tools",
          body: (
            <p>
              A strong score or a valid certificate does not mean that an account or website is safe. The checks show single
              technical facts at one moment.
            </p>
          )
        },
        {
          heading: "Photos for exams, passports and visas",
          body: (
            <p>
              The resizer changes dimensions and file size. It does not check whether a photo meets official rules.
              Requirements change, so follow the current notice of the organisation.
            </p>
          )
        },
        {
          heading: "Names and links",
          body: (
            <p>
              Product names on this site belong to their owners. Mentioning them does not mean that they support or endorse
              us. We are not responsible for the content of other websites. If you see a mistake, please{" "}
              <Link href="/contact">tell us</Link>.
            </p>
          )
        }
      ]}
    />
  );
}
