import type { Metadata } from "next";
import Link from "next/link";
import TextPage from "@/components/TextPage";
import { buildPageMetadata } from "@/lib/seo";

const EMAIL = "hello@smalldevtool.com";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact SmallDevTool - Report a Problem or Ask a Question",
  description:
    "Contact SmallDevTool by email to report a problem with a tool, suggest a new one or ask about privacy. See which details help us to find a fault.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <TextPage
      title="Contact us"
      description="Report a problem, suggest a tool or ask a question about your data."
      path="/contact"
      crumb="Contact"
      sections={[
        {
          heading: "Email",
          body: (
            <p>
              Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          )
        },
        {
          heading: "If a tool does not work",
          body: (
            <>
              <p>These details help us to find the cause:</p>
              <ul>
                <li>The address of the tool page.</li>
                <li>The exact error message.</li>
                <li>File type and size, or the text you entered if it is not private.</li>
                <li>Your browser and device, for example Chrome on Android.</li>
              </ul>
              <p>Please do not send confidential documents or passwords by email.</p>
            </>
          )
        },
        {
          heading: "Before you write",
          body: (
            <p>
              Each tool page has a list of common problems with fixes. Questions about files and data are answered in the{" "}
              <Link href="/privacy">privacy policy</Link>.
            </p>
          )
        }
      ]}
    />
  );
}
