import { defineContent, type ToolSeo } from "./define";

export const networkContent: Record<string, ToolSeo> = {
  "password-strength-checker": defineContent({
    title: "Password Strength Checker - Test It Privately",
    description: "Check how strong a password is and get tips to improve it. The check runs in your browser, so the password is never sent anywhere.",
    h1: "Password Strength Checker",
    intro: "Type a password to see a score and what would make it stronger. The check happens on your device and the password is not sent or saved.",
    keyword: "password strength checker",
    keywords: ["check password strength", "how strong is my password", "password tester", "password security check"],
    howTo: "How to check a password",
    steps: [
      ["Type a password", "It is shown as you type, so make sure nobody is looking."],
      ["Run the check", "You get a score out of 100 and a rating."],
      ["Follow the suggestions", "Length helps most. Then avoid reusing the password on another site."]
    ],
    example: { input: "Summer2026", output: "Score: 50/100\nStrength: Weak\nLength: 10 characters\nHas Lowercase: Yes\nHas Uppercase: Yes\nHas Number: Yes\nHas Symbol: No\nSuggestions: Use at least 12 characters. Add at least one symbol." },
    uses: [
      ["Before you change a password", "See whether the new one is really better."],
      ["Teaching", "Show how length and variety change the score."],
      ["Password rules", "Try examples when you write a policy."]
    ],
    limits: ["The score looks at length and character types only.", "It does not know common passwords or leaked lists, so \"Password123!\" still scores high although it is a bad choice.", "It does not detect names, dates or keyboard patterns."],
    fixes: [
      ["A simple password got a high score", "The tool cannot recognise words and patterns. Use a random password instead of one you made up."],
      ["My long passphrase scored low", "It may have no capitals, numbers or symbols. Four or more random words are still a strong choice."],
      ["A site refuses my password", "Its rules may forbid spaces or some symbols, or limit the length."]
    ],
    faqs: [
      ["Is it safe to type my real password here?", "The check runs in your browser and nothing is sent. As a habit, test a similar password and not the one you use."],
      ["How long should a password be?", "At least 12 characters, and 14 or more for email, banking and your password manager."],
      ["What matters more, length or symbols?", "Length. Every extra character multiplies the possibilities, while one symbol adds little."],
      ["How do I check if my password was leaked?", "Use Pwned Passwords on haveibeenpwned.com, or the check built into Chrome, Safari, Firefox and most password managers."],
      ["What is safer than a strong password?", "Passkeys, where a site offers them, or two-step verification on top of a unique password."]
    ],
    related: ["password-generator", "bcrypt-generator", "sha256-hash-generator", "random-number-generator"]
  }),
  "sha256-hash-generator": defineContent({
    title: "SHA-256 Hash Generator - Hash Text in Your Browser",
    description: "Create the SHA-256 hash of any text, calculated in your browser. See an example and learn why it should not be used alone for passwords.",
    h1: "SHA-256 Hash Generator",
    intro: "Enter text to get its SHA-256 hash as 64 hexadecimal characters. The hash is calculated in your browser, so the text is not sent to a server.",
    keyword: "sha256 hash generator",
    keywords: ["sha256 online", "generate sha256", "sha-256 encoder", "text to sha256"],
    howTo: "How to create a SHA-256 hash",
    steps: [
      ["Enter the text", "Spaces and line breaks count, also at the end."],
      ["Run the tool", "The hash always has 64 characters."],
      ["Compare or copy", "Two texts with the same hash are, in practice, identical."]
    ],
    example: { input: "hello", output: "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824" },
    uses: [
      ["Check a match", "Compare two long values without reading them."],
      ["Development", "Get the expected value for a unit test."],
      ["Learning", "Change one letter and see the whole hash change."]
    ],
    limits: ["Text only. For files, use sha256sum on Linux, shasum -a 256 on a Mac or Get-FileHash on Windows.", "Text is read as UTF-8.", "Plain SHA-256 without a key. It does not create HMAC signatures."],
    fixes: [
      ["My hash differs from another tool", "Look for a hidden line break or space at the end. In a terminal use echo -n, because plain echo adds a line break."],
      ["The hash has capital letters elsewhere", "Upper and lower case are the same value in hexadecimal."],
      ["I need the result as Base64", "This tool gives hexadecimal. Convert the bytes in your own code."]
    ],
    faqs: [
      ["Can SHA-256 be decrypted?", "No. A hash cannot be reversed. Short or common texts can still be found by trying guesses."],
      ["Should I store passwords as SHA-256?", "No. It is too fast, so attackers can try billions of guesses. Use bcrypt, scrypt or Argon2."],
      ["Is SHA-256 better than MD5?", "Yes. MD5 is broken for security, because different inputs with the same hash can be made. No such case is known for SHA-256."],
      ["Why is the hash always the same length?", "SHA-256 always gives 256 bits, which are 64 hexadecimal characters, for one letter or a whole book."],
      ["Is SHA-256 encryption?", "No. Encryption can be undone with a key. Hashing is one-way and has no key."]
    ],
    related: ["md5-hash-generator", "bcrypt-generator", "base64-encoder-decoder", "password-strength-checker"]
  }),
  "md5-hash-generator": defineContent({
    title: "MD5 Hash Generator - Create an MD5 Checksum of Text",
    description: "Generate the MD5 hash of any text online. See where MD5 is still fine, such as checksums, and why it must not protect passwords.",
    h1: "MD5 Hash Generator",
    intro: "Enter text to get its MD5 hash as 32 hexadecimal characters. MD5 is fine for checksums and cache keys, but it is not safe for passwords or signatures.",
    keyword: "md5 hash generator",
    keywords: ["md5 generator", "md5 online", "text to md5", "md5 checksum"],
    howTo: "How to create an MD5 hash",
    steps: [
      ["Enter the text", "Every character counts, including spaces."],
      ["Run the tool", "The result has 32 characters."],
      ["Copy the hash", "Compare it with the value you expect."]
    ],
    example: { input: "hello", output: "5d41402abc4b2a76b9719d911017c592" },
    uses: [
      ["Gravatar and older APIs", "Some services still ask for an MD5 value."],
      ["Cache keys", "Turn a long string into a short, fixed-length key."],
      ["Finding duplicates", "Compare values quickly when nobody would cheat."]
    ],
    limits: ["Text only, not files.", "Not suitable for passwords, signatures or proof that a file was not changed on purpose.", "Text is read as UTF-8, so é gives another hash than in an old single-byte encoding."],
    fixes: [
      ["The hash does not match", "Check for a space or line break at the end, and for capital letters."],
      ["Gravatar shows no picture", "Trim the email address and write it in lowercase before you hash it. Gravatar now also accepts SHA-256."],
      ["I need the MD5 of a file", "Use md5sum on Linux, md5 on a Mac or Get-FileHash -Algorithm MD5 on Windows."]
    ],
    faqs: [
      ["Is MD5 still secure?", "Not for security. Since 2004, researchers can create two inputs with the same MD5 hash. Use SHA-256 instead."],
      ["Can an MD5 hash be decrypted?", "Not decrypted, but many common words and passwords can be found in public lookup tables."],
      ["When is MD5 still acceptable?", "For finding accidental errors, for cache keys and for finding duplicates, where nobody gains by cheating."],
      ["How long is an MD5 hash?", "128 bits, written as 32 hexadecimal characters."],
      ["What should I use for passwords?", "bcrypt, scrypt or Argon2. They are slow on purpose and use a salt."]
    ],
    related: ["sha256-hash-generator", "bcrypt-generator", "base64-encoder-decoder", "password-strength-checker"]
  }),
  "bcrypt-generator": defineContent({
    title: "Bcrypt Generator - Create a Bcrypt Hash with Rounds",
    description: "Generate a salted bcrypt hash with 4 to 14 rounds. Understand the cost factor, how to verify a hash and why each run gives another result.",
    h1: "Bcrypt Hash Generator",
    intro: "Create a bcrypt hash for test users, seed data or a config file. Every run uses a new random salt, so the same password gives a different hash each time.",
    keyword: "bcrypt generator",
    keywords: ["bcrypt hash generator", "bcrypt online", "generate bcrypt password", "bcrypt rounds", "htpasswd bcrypt"],
    howTo: "How to generate a bcrypt hash",
    steps: [
      ["Enter a test password", "The hash is made in your browser and the password is not sent anywhere."],
      ["Choose the rounds", "Leave it empty for 10. Higher is slower and safer."],
      ["Copy the hash", "Store the complete string. It contains the version, cost and salt."]
    ],
    example: { input: "Password: test1234, rounds: 10", output: "Rounds: 10\nBcrypt Hash: $2b$10$ followed by 53 characters", note: "The first 22 of the 53 characters are the salt and the other 31 are the hash." },
    uses: [
      ["Seed data", "Create users for a development database."],
      ["Resetting a test login", "Put a known password in a local database."],
      ["Learning", "See how the parts of a bcrypt string fit together."]
    ],
    limits: ["Rounds from 4 to 14.", "bcrypt uses only the first 72 bytes of a password.", "It creates hashes. It does not check a password against an existing hash.", "Hashing runs on your device, so 13 or 14 rounds can take many seconds on a phone."],
    fixes: [
      ["My framework rejects the hash", "Some older libraries expect $2a$ or $2y$ instead of $2b$. For normal passwords these are compatible, so changing the prefix often works."],
      ["Every hash is different", "That is correct. The random salt changes each time, and your library reads it from the hash."],
      ["The run takes long", "Each extra round doubles the work. 14 rounds take 16 times as long as 10."]
    ],
    faqs: [
      ["What is a bcrypt salt round?", "The cost factor. 10 rounds means 2 to the power of 10, or 1,024, repetitions. Adding one doubles the time for you and for an attacker."],
      ["How many rounds should I use?", "10 is a common minimum. Choose the highest number that keeps your login fast, often 10 to 12, and test it on your own server."],
      ["How do I verify a bcrypt hash?", "Use your library's compare function, such as bcrypt.compare(password, hash) in Node.js. Do not hash again and compare the text, because the salt is different."],
      ["Can a bcrypt hash be reversed?", "No. An attacker has to guess passwords one at a time, and bcrypt makes each guess slow. Weak passwords can still be guessed."],
      ["Is bcrypt still a good choice?", "Yes, it is widely supported. OWASP recommends Argon2id for new systems and accepts bcrypt with a cost of 10 or more where Argon2id is not available."]
    ],
    related: ["password-generator", "sha256-hash-generator", "password-strength-checker", "md5-hash-generator"]
  }),
  "ssl-checker": defineContent({
    title: "SSL Checker - Certificate Expiry Date & Issuer",
    description: "Check when a website's SSL certificate expires, who issued it and how many days are left. Learn how to fix expired or wrong certificates.",
    h1: "SSL Checker - See When a Certificate Expires",
    intro: "Enter a domain to see its certificate's issuer, start date, expiry date and days left. It is a fast way to confirm that a renewal really went live.",
    keyword: "ssl checker",
    keywords: ["ssl certificate checker", "check ssl expiry", "ssl expiration date", "https certificate check"],
    howTo: "How to check an SSL certificate",
    steps: [
      ["Enter a domain", "example.com or a full URL. Check www and non-www separately."],
      ["Run the check", "Our server connects to port 443 and reads the certificate."],
      ["Look at the days left", "Renew when fewer than about 30 days remain, or check that automatic renewal works."]
    ],
    example: { input: "example.com", output: "Host: example.com\nIssuer: (certificate authority)\nSubject: example.com\nValid From: 2026-01-10\nValid To: 2026-04-10\nDays Left: 54\nStatus: Valid", note: "Sample values to show the format." },
    uses: [
      ["Confirm a renewal", "Check that visitors get the new certificate."],
      ["Before a launch", "Make sure HTTPS is ready on a new domain."],
      ["Find the issuer", "See which authority or host manages the certificate."]
    ],
    limits: ["\"Valid\" refers to the dates only. The tool does not check the trust chain or whether the name matches.", "Port 443 only.", "It does not test TLS versions or ciphers."],
    fixes: [
      ["Status is valid, but the browser shows a warning", "The certificate may be for another name, self-signed or missing its intermediate certificate. The browser's error code tells you which."],
      ["The old certificate still shows", "Reload the web server after renewal, and check your CDN, which may have its own certificate."],
      ["\"Unable to check SSL\"", "The domain does not accept connections on port 443. Check DNS and the firewall."]
    ],
    faqs: [
      ["How long is an SSL certificate valid?", "Let's Encrypt certificates last up to 90 days. The maximum for public certificates is being reduced in steps, so automatic renewal is the sensible choice."],
      ["What happens when a certificate expires?", "Browsers show a full-page warning and most visitors leave. APIs and apps that use the site stop working."],
      ["What is the difference between SSL and TLS?", "TLS is the modern version. SSL itself is obsolete, but people still use the name for certificates."],
      ["Does HTTPS help SEO?", "It is a small ranking signal for Google. The larger effect is that visitors do not see a warning."],
      ["Is a paid certificate safer than a free one?", "The encryption is the same. Paid certificates can add company checks, support or a warranty."]
    ],
    related: ["dns-lookup-tool", "http-header-checker", "website-uptime-checker", "ip-address-finder"]
  }),
  "dns-lookup-tool": defineContent({
    title: "DNS Lookup - Check A, MX, TXT, NS & CNAME Records",
    description: "Look up A, AAAA, MX, NS, TXT and CNAME records for any domain in one go. Check a DNS change, email setup or domain verification.",
    h1: "DNS Lookup - All Common Records at Once",
    intro: "Enter a domain to see its A, AAAA, MX, NS, TXT and CNAME records together. Use it after a DNS change, or when email and websites do not behave as expected.",
    keyword: "dns lookup",
    keywords: ["check dns records", "mx record lookup", "txt record checker", "nameserver lookup", "dns checker"],
    howTo: "How to look up DNS records",
    steps: [
      ["Enter a domain", "Use example.com, or a subdomain such as mail.example.com."],
      ["Run the lookup", "All six record types are requested together."],
      ["Compare with your DNS settings", "Record types that do not exist are left out of the result."]
    ],
    example: { input: "example.com", output: "Domain: example.com\nA: 192.0.2.10\nMX: mail.example.com (priority 10)\nNS: ns1.example.net, ns2.example.net\nTXT: v=spf1 include:_spf.example.net ~all", note: "Sample values to show the format." },
    uses: [
      ["Website moves", "Check that the A record points to the new server."],
      ["Email problems", "Confirm the MX and SPF records of a domain."],
      ["Domain verification", "See whether a TXT record for Google or Microsoft is public."]
    ],
    limits: ["Shows the answer from our server's resolver, in one location.", "TTL values, SOA, CAA and SRV records are not shown.", "DKIM and DMARC need their full names, for example _dmarc.example.com."],
    fixes: [
      ["The old value still shows", "The record is cached until its TTL runs out, often between 5 minutes and 24 hours."],
      ["\"No DNS records found\"", "Check the spelling, and whether the domain has expired."],
      ["My DMARC record is missing", "Look up _dmarc.yourdomain.com. It is not stored on the main domain."]
    ],
    faqs: [
      ["How long does a DNS change take?", "Usually minutes to a few hours, up to the TTL of the old record. Changing nameservers can take 24 to 48 hours."],
      ["What does an A record do?", "It connects a domain with an IPv4 address. AAAA does the same for IPv6."],
      ["What are MX records?", "They name the servers that receive email for a domain. The lowest priority number is tried first."],
      ["Why is there no CNAME for my main domain?", "The DNS standard does not allow a CNAME next to other records at the root. Use an A record, or ALIAS or ANAME if your provider has it."],
      ["Can I see who owns a domain?", "Not with DNS. Use a WHOIS or RDAP lookup, although many owners are hidden for privacy."]
    ],
    related: ["ssl-checker", "ip-address-finder", "website-uptime-checker", "http-header-checker"]
  }),
  "http-header-checker": defineContent({
    title: "HTTP Header Checker - Status, Cache & Security Headers",
    description: "Check the HTTP status and main response headers of any URL, including cache-control, HSTS and content-security-policy, and what each means.",
    h1: "HTTP Header Checker",
    intro: "Enter a URL to see its status code and the headers that matter most for caching and security. Redirects are followed, so you see the headers of the final page.",
    keyword: "http header checker",
    keywords: ["check http headers", "response header checker", "security headers check", "cache-control checker"],
    howTo: "How to check HTTP headers",
    steps: [
      ["Enter a URL", "https:// is added if you leave it out."],
      ["Run the check", "Our server requests the page and reads the answer."],
      ["Look for what is missing", "Only headers that the server sent are listed."]
    ],
    example: { input: "https://example.com", output: "URL: https://example.com\nHTTP Code: 200\nHeaders:\ncontent-type: text/html\ncache-control: max-age=86400\nserver: nginx", note: "Sample values to show the format." },
    uses: [
      ["Security review", "See if HSTS, a content security policy and nosniff are set."],
      ["Caching problems", "Read cache-control when visitors keep getting an old version."],
      ["After a deployment", "Confirm that new server rules are live."]
    ],
    limits: ["Shows nine headers: content-type, content-length, cache-control, server, strict-transport-security, x-frame-options, x-content-type-options, referrer-policy and content-security-policy.", "Redirect steps are not listed, only the final answer.", "Pages behind a login show the headers of the login page."],
    fixes: [
      ["The code is 403, but the site works for me", "The site blocks requests from servers or bots. Use the Network panel of your browser instead."],
      ["A header I set is missing", "It may not be in the list above, or a CDN removed it. curl -I https://yoursite.com shows everything."],
      ["\"Unable to fetch headers\"", "The address is wrong, the server is down or its certificate is not valid."]
    ],
    faqs: [
      ["Which security headers should every site have?", "Start with strict-transport-security, x-content-type-options: nosniff and referrer-policy. Then add a content-security-policy and test it in report-only mode first."],
      ["What does cache-control: no-cache mean?", "The browser may keep a copy but must check with the server before using it. no-store means that no copy is kept."],
      ["What is HSTS?", "A header that tells browsers to use only HTTPS for your site. Turn it on when every page and subdomain works over HTTPS."],
      ["How do I see a redirect chain?", "Run curl -IL followed by the URL. Each step is printed with its status code."],
      ["Do headers affect SEO?", "Some do. X-Robots-Tag: noindex removes a page from search, and wrong status codes confuse crawlers. X-Robots-Tag is not in the list here, so check it with curl."]
    ],
    related: ["ssl-checker", "website-uptime-checker", "dns-lookup-tool", "meta-tag-analyzer"]
  }),
  "website-uptime-checker": defineContent({
    title: "Is This Website Down? Check Its Status Right Now",
    description: "Check if a website is up or down from outside your network. See the HTTP status code and response time, and what each result means.",
    h1: "Website Uptime Checker - Is It Down or Just Me?",
    intro: "Enter a website to see whether it answers our server, which status code it returns and how long that takes. If it works here but not for you, the problem is probably on your side.",
    keyword: "is website down",
    keywords: ["website uptime checker", "website status checker", "check if site is down", "down for everyone or just me"],
    howTo: "How to check if a website is down",
    steps: [
      ["Enter the address", "Use the exact page that fails, not only the home page."],
      ["Run the check", "Our server requests the page once."],
      ["Compare with your own result", "UP here but not for you points to your network, DNS or browser."]
    ],
    example: { input: "example.com", output: "URL: https://example.com\nStatus: UP\nHTTP Code: 200\nResponse Time: 184 ms", note: "The time changes with every check." },
    uses: [
      ["Site not loading", "Find out if the problem is yours or theirs."],
      ["After a deployment", "Confirm that your site answers from outside."],
      ["Support", "Give a client a clear status instead of \"it works for me\"."]
    ],
    limits: ["One check at a time. It does not monitor a site or send alerts.", "Checks from one location.", "Any code of 400 or higher counts as DOWN, also when a site only blocks automated requests."],
    fixes: [
      ["DOWN with code 403 or 429", "The site is probably online and blocks requests from servers. Open it in your browser to be sure."],
      ["DOWN with an error and no code", "There was no answer at all. Check the spelling, then the DNS records and SSL certificate."],
      ["UP here, but it does not load for me", "Try mobile data, a private window and another DNS server, and turn off your VPN."]
    ],
    faqs: [
      ["Is the website down for everyone or just me?", "If this page says UP, the site answers other networks and the cause is likely local. If it says DOWN with a 5xx code, the site itself has a problem."],
      ["What does a 500, 502 or 503 code mean?", "500 is an error in the application, 502 means that a server behind the proxy did not answer properly, and 503 means overload or maintenance."],
      ["What does a 404 mean?", "The server works, but that page does not exist. Check the rest of the address."],
      ["What is a good response time?", "Under about 500 ms is fine for a page request. This time also includes the distance between our server and the site."],
      ["What does 99.9% uptime mean?", "Up to about 8 hours and 46 minutes of downtime in a year."]
    ],
    related: ["http-header-checker", "dns-lookup-tool", "ssl-checker", "ip-address-finder"]
  })
};
