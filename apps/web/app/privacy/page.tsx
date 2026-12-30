import type { Metadata } from "next";
import Link from "next/link";
import TextPage from "@/components/TextPage";
import { isBrowserOnly } from "@/lib/processing";
import { buildPageMetadata } from "@/lib/seo";
import { GA_ID } from "@/lib/site";
import { tools } from "@/lib/tools";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy - Files, Text and Data | SmallDevTool",
  description:
    "How SmallDevTool handles your files and text: which tools run in your browser, when uploads are deleted, what we log and which services are involved.",
  path: "/privacy"
});

export default function PrivacyPage() {
  const browserTools = tools.filter((tool) => isBrowserOnly(tool.slug));

  return (
    <TextPage
      title="Privacy Policy"
      description="What happens to the files and text you use here, what is recorded, and which other services are involved."
      path="/privacy"
      crumb="Privacy Policy"
      updated="30 December 2026"
      sections={[
        {
          heading: "The short version",
          body: (
            <ul>
              <li>You do not need an account, and we do not ask for your name.</li>
              <li>Some tools never send your input to us. Others need our server.</li>
              <li>Uploaded files are used for your run only and are not kept afterwards.</li>
              <li>We count how often each tool is used, and our server keeps technical access logs.</li>
              <li>Please do not enter secrets or highly sensitive documents in tools that use a server.</li>
            </ul>
          )
        },
        {
          heading: "Tools that run in your browser",
          body: (
            <>
              <p>For these tools, what you enter or upload is processed on your device and is not sent to our server:</p>
              <ul>
                {browserTools.map((tool) => (
                  <li key={tool.slug}>
                    <Link href={`/tools/${tool.slug}`}>{tool.name}</Link>
                  </li>
                ))}
              </ul>
            </>
          )
        },
        {
          id: "files",
          heading: "Files you upload to other tools",
          body: (
            <>
              <p>Files travel over an encrypted HTTPS connection. What happens next depends on the tool:</p>
              <ul>
                <li>
                  PDF and Office conversions, PDF compression and background removal: a temporary copy is written for the
                  run and deleted when the run ends, also when it fails.
                </li>
                <li>Other image tools, JPG to PDF and Merge PDF: your files are processed in your browser.</li>
              </ul>
              <p>
                We do not keep a copy of your result, so download it before you close the page. We do not use your files
                for anything else.
              </p>
            </>
          )
        },
        {
          heading: "Text you enter",
          body: (
            <p>
              Text sent to our server is used to create your result. For some text tools, the result can be stored for
              about five minutes so that the same request is answered faster. It is then removed automatically.
            </p>
          )
        },
        {
          heading: "Other services",
          body: (
            <>
              <p>Some tools pass your input on to another company, because they cannot work without it:</p>
              <ul>
                <li>
                  OpenAI: rewriting, paraphrasing, grammar, title, tag, hashtag, caption, bio, username and business name
                  tools, and text to speech.
                </li>
                <li>Google Translate: text to speech, when the OpenAI voice is not available.</li>
                <li>ip-api.com: the IP address you look up.</li>
                <li>
                  The website you check, in the uptime, SSL, DNS and header tools. The request comes from our server, not
                  from your address.
                </li>
              </ul>
              <p>The website is hosted by Vercel, which processes your requests to deliver the pages.</p>
            </>
          )
        },
        {
          heading: "Statistics and logs",
          body: (
            <ul>
              <li>
                For each run on our server we store the name of the tool, the time, the traffic source and a hash of your
                IP address. We do not store your input with it.
              </li>
              <li>
                Like most servers, ours writes access logs with IP address, time, requested address and browser type.
                They are used to find faults and abuse.
              </li>
            </ul>
          )
        },
        {
          heading: "What is stored in your browser",
          body: (
            <>
              <p>Your browser keeps these entries on your device. They are not sent to us:</p>
              <ul>
                <li>Tools you saved and tools you opened recently, for the list on the homepage.</li>
                <li>What you typed into the invoice generator and the resume builder, until you press Clear form.</li>
              </ul>
              <p>Clearing the website data in your browser settings removes all of it.</p>
            </>
          )
        },
        {
          heading: "Cookies and visitor statistics",
          body: GA_ID ? (
            <p>
              We use Google Analytics to count page views. It is set up not to store cookies or advertising data. Google receives the
              address of the page, your browser type and your approximate location. We do not send it what you enter in a tool.
            </p>
          ) : (
            <p>This site does not set advertising or analytics cookies.</p>
          )
        },
        {
          heading: "Your questions and requests",
          body: (
            <p>
              Depending on where you live, you may have the right to ask for access to your data or its deletion. Write to{" "}
              <a href="mailto:hello@smalldevtool.com">hello@smalldevtool.com</a>. We will update this page when the way we
              handle data changes.
            </p>
          )
        }
      ]}
    />
  );
}
