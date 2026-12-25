import type { Metadata } from "next";
import Link from "next/link";
import TextPage from "@/components/TextPage";
import { buildPageMetadata } from "@/lib/seo";
import { getCategories, tools } from "@/lib/tools";

export const metadata: Metadata = buildPageMetadata({
  title: "About SmallDevTool - Free Online Tools and How They Work",
  description:
    "What SmallDevTool offers, how the tools work, which ones run fully in your browser, and how to report a mistake or suggest a new tool.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <TextPage
      title="About SmallDevTool"
      description={`A collection of ${tools.length} free online tools for small jobs with documents, images, text, numbers and code.`}
      path="/about"
      crumb="About"
      sections={[
        {
          heading: "What you will find here",
          body: (
            <>
              <p>
                Each tool does one job: split a PDF, bring a photo under a KB limit, format JSON, calculate an EMI. You
                open the page, enter your data and take the result. There is no account to create.
              </p>
              <ul>
                {getCategories().map((category) => (
                  <li key={category.slug}>
                    <Link href={`/category/${category.slug}`}>{category.title}</Link>: {category.description}
                  </li>
                ))}
              </ul>
            </>
          )
        },
        {
          heading: "How the tools work",
          body: (
            <>
              <p>
                Some tools run completely in your browser, for example{" "}
                <Link href="/tools/split-pdf">Split PDF</Link>,{" "}
                <Link href="/tools/compress-image-to-kb">Compress Image to KB</Link> and{" "}
                <Link href="/tools/json-formatter">JSON Formatter</Link>. Others need a server, for example to convert a
                Word document. A note under every tool says which applies.
              </p>
              <p>
                The <Link href="/privacy#files">privacy policy</Link> explains what happens to files and text that you
                send.
              </p>
            </>
          )
        },
        {
          heading: "What we aim for on every page",
          body: (
            <ul>
              <li>Instructions and examples that match what the tool really does.</li>
              <li>Limits stated openly, including file sizes and cases where a tool does not work well.</li>
              <li>Files without a watermark.</li>
            </ul>
          )
        },
        {
          heading: "Found a mistake or missing a tool?",
          body: (
            <p>
              Write to us through the <Link href="/contact">contact page</Link>. Reports about wrong results are
              especially welcome.
            </p>
          )
        }
      ]}
    />
  );
}
