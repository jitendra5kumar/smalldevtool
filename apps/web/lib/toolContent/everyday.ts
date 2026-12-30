import { defineContent, type ToolSeo } from "./define";

export const everydayContent: Record<string, ToolSeo> = {
  "percentage-calculator": defineContent({
    title: "Percentage Calculator - What Percent Is X of Y?",
    description: "Work out what percentage one number is of another, for marks, scores and budgets. Includes the formula and other percentage sums.",
    h1: "Percentage Calculator - X Is What Percent of Y?",
    intro: "Enter a value and a total to see the percentage, together with the formula. It suits exam marks, survey results, budgets and progress.",
    keyword: "percentage calculator",
    keywords: ["what percent of", "marks percentage calculator", "calculate percentage of marks", "percent of a number"],
    howTo: "How to calculate a percentage",
    steps: [
      ["Enter the value", "The part you have, for example 432 marks."],
      ["Enter the total", "The whole, for example 500 marks."],
      ["Read the result", "The percentage is rounded to two decimals."]
    ],
    example: { input: "Value 432, total 500", output: "432 is 86.40% of 500\nFormula: (432 / 500) * 100" },
    uses: [
      ["Exam marks", "Add up your marks and the maximum marks, then enter both totals."],
      ["Budgets", "See what share of your income goes to rent."],
      ["Progress", "Turn 37 of 120 finished tasks into a percentage."]
    ],
    limits: ["Answers one question: what percent X is of Y.", "Percentage increase and \"X% of Y\" need a small extra step, explained below.", "The total cannot be zero."],
    fixes: [
      ["The result is above 100%", "The value is larger than the total. That can be right, for example for sales above target. Otherwise swap the numbers."],
      ["My school's percentage is different", "Some boards count only the best subjects or leave out extra ones. Add up the marks by their rule first."],
      ["I typed a comma and it failed", "Enter 1250 and not 1,250."]
    ],
    faqs: [
      ["How do I calculate the percentage of my marks?", "Add the marks you got in all subjects, add the maximum marks, and enter both totals. 432 of 500 is 86.40%."],
      ["How do I find 15% of a number?", "Multiply it by 0.15. 15% of 80 is 12."],
      ["How do I calculate a percentage increase?", "Subtract the old value from the new one, then enter that difference as the value and the old value as the total. From 80 to 100: 20 of 80 is 25%."],
      ["What is the difference between percent and percentage points?", "A rate that goes from 4% to 5% rises by 1 percentage point, which is an increase of 25%."],
      ["How do I turn a CGPA into a percentage?", "There is no universal formula. Use the one your university or board publishes."]
    ],
    related: ["discount-calculator", "loan-emi-calculator", "age-calculator", "date-difference-calculator"]
  }),
  "discount-calculator": defineContent({
    title: "Discount Calculator - Final Price After % Off",
    description: "Find the sale price and how much you save from the original price and the discount. See how stacked discounts and sales tax work.",
    h1: "Discount Calculator - Price After Percent Off",
    intro: "Enter the original price and the discount to see what you pay and what you save. It works for any currency.",
    keyword: "discount calculator",
    keywords: ["percent off calculator", "sale price calculator", "calculate discount", "price after discount"],
    howTo: "How to calculate a discount",
    steps: [
      ["Enter the original price", "Numbers only, without a currency sign."],
      ["Enter the discount", "For 25% off, type 25."],
      ["Read the final price", "The saving and the price to pay are both shown."]
    ],
    example: { input: "Original price 80, discount 25", output: "Final Price: 60.00\nYou Save: 20.00" },
    uses: [
      ["Shopping", "Check a sale price before you go to the till."],
      ["Shops and sellers", "Work out the price to print on a label."],
      ["Quotes", "Show a client the price after an agreed discount."]
    ],
    limits: ["One discount at a time.", "Tax and shipping are not included.", "Results are rounded to two decimals."],
    fixes: [
      ["\"The discount must be between 0 and 100 percent\"", "You may have entered an amount of money. Divide it by the price and multiply by 100 to get the percentage."],
      ["The shop's price is slightly different", "Shops may round each item, or take the discount off the price before tax."],
      ["I have two discounts", "Calculate the first, then enter that result as the original price for the second."]
    ],
    faqs: [
      ["Is 20% off plus 10% off the same as 30% off?", "No. The second discount applies to the reduced price. 100 becomes 80 and then 72, which is 28% off."],
      ["How do I find the original price from a sale price?", "Divide the sale price by 1 minus the discount. 60 after 25% off is 60 / 0.75 = 80."],
      ["What percentage did I save?", "Divide the saving by the original price in the percentage calculator. 20 of 80 is 25%."],
      ["Is the discount taken before or after tax?", "Store discounts normally come off before sales tax. In countries where prices include VAT or GST, the shown price already contains the tax."],
      ["What is buy one, get one half price?", "For two items of the same price, it equals 25% off both."]
    ],
    related: ["percentage-calculator", "loan-emi-calculator", "date-difference-calculator", "random-number-generator"]
  }),
  "date-difference-calculator": defineContent({
    title: "Date Difference Calculator - Days Between Two Dates",
    description: "Count the days between two dates and see the gap in years, months and weeks. Learn when to add a day for contracts, visas and leave.",
    h1: "Date Difference Calculator - Days Between Dates",
    intro: "Choose two dates to see how far apart they are, as total days, as weeks and as years, months and days.",
    keyword: "days between dates",
    keywords: ["date difference calculator", "days between two dates", "how many days until", "weeks between dates"],
    howTo: "How to count the days between two dates",
    steps: [
      ["Choose the first date", "Use the date picker."],
      ["Choose the second date", "The order does not matter."],
      ["Read the difference", "Use total days for deadlines, and years, months and days for durations."]
    ],
    example: { input: "From 2026-01-15 to 2026-03-20", output: "Difference: 0 years, 2 months, 5 days\nTotal Days: 64\nTotal Weeks: 9.14" },
    uses: [
      ["Deadlines", "See how many days are left until an exam or a launch."],
      ["Travel and visas", "Count the length of a stay."],
      ["Work", "Work out length of service or a notice period."]
    ],
    limits: ["The end date is not counted. Add 1 day if both days count.", "Weekends and holidays are included.", "Times of day are not considered."],
    fixes: [
      ["The result is one day short", "Your form counts both the first and last day. Add 1."],
      ["Another site shows different months", "Months have different lengths, so tools can split the rest differently. The total number of days is the same."],
      ["I need working days", "Use NETWORKDAYS in Excel or Google Sheets, which skips weekends and the holidays you list."]
    ],
    faqs: [
      ["Does the count include the end date?", "No. From 1 March to 2 March is 1 day. Add 1 if you need both days, for example for a hotel or visa day count."],
      ["Are leap years counted?", "Yes. 29 February is included whenever it falls between the dates."],
      ["How many weeks are in the result?", "Total days divided by 7. 64 days is 9.14 weeks, which means 9 weeks and 1 day."],
      ["How do I find the days until a date?", "Choose today as the first date and the event as the second."],
      ["Can I calculate someone's age?", "Yes, but the age calculator is made for that and also shows total months."]
    ],
    related: ["age-calculator", "percentage-calculator", "loan-emi-calculator", "discount-calculator"]
  }),
  "random-number-generator": defineContent({
    title: "Random Number Generator - Any Range, No Repeats",
    description: "Generate up to 100 random numbers in any range, whole or decimal, with an option for no repeats. Good for draws, dice and samples.",
    h1: "Random Number Generator",
    intro: "Choose a minimum, a maximum and how many numbers you need. Both ends of the range are included, and you can ask for numbers without repeats.",
    keyword: "random number generator",
    keywords: ["random number between 1 and 100", "random number no repeats", "number picker", "raffle number generator"],
    howTo: "How to generate random numbers",
    steps: [
      ["Set the range", "Leave it empty for 1 to 100."],
      ["Choose how many", "Up to 100 numbers per run. Set unique to yes to avoid repeats."],
      ["Run the tool", "Run it again for a new set."]
    ],
    example: { input: "Min 1, max 6, how many 3", output: "4\n1\n6", note: "Your numbers will be different. That is the point." },
    uses: [
      ["Draws and raffles", "Number the entries and pick a winner."],
      ["Games", "Roll dice of any size."],
      ["Classrooms and samples", "Choose students or records at random."]
    ],
    limits: ["Up to 100 numbers per run.", "Decimals can have 1 to 8 places.", "Numbers come from a standard software generator. Do not use them for passwords, keys or gambling."],
    fixes: [
      ["\"Range is too small\"", "You asked for more unique numbers than the range contains. 1 to 10 has only 10."],
      ["The same number came up twice", "That is normal in random results. Set unique to yes."],
      ["I got whole numbers but need decimals", "Change the number type to decimal and set the decimal places."]
    ],
    faqs: [
      ["Are the minimum and maximum included?", "Yes, for whole numbers. A range of 1 to 6 can give 1, 6 and everything between."],
      ["How do I pick a random winner?", "Give every entry a number, set the range from 1 to the number of entries and generate one number. For a public draw, record the screen."],
      ["Can I use it for lottery numbers?", "Yes: set the range of your lottery and unique to yes. It does not improve your chances, because every combination is equally likely."],
      ["Are the numbers truly random?", "They are pseudo-random, which means that software calculates them. That is fine for games and samples."],
      ["What should I use for a secure code?", "Use the password generator, which uses your browser's cryptographic generator."]
    ],
    related: ["password-generator", "random-name-generator", "percentage-calculator", "date-difference-calculator"]
  }),
  "random-name-generator": defineContent({
    title: "Random Name Generator - First and Last Names",
    description: "Generate up to 20 random full names for test data, story characters and mock-ups. A simple list of common first and last names.",
    h1: "Random Name Generator - Full Names for Tests and Stories",
    intro: "Get a list of first and last names in one click. The names are combined from a small set of common English and Indian names, which is enough for mock-ups, sample records and minor characters.",
    keyword: "random name generator",
    keywords: ["fake name generator", "random full name", "test data names", "character name ideas"],
    howTo: "How to generate random names",
    steps: [
      ["Choose how many", "From 1 to 20. Leave it empty for 5."],
      ["Run the tool", "You get a list of first and last names."],
      ["Copy the list", "Run it again if you want other combinations."]
    ],
    example: { input: "3", output: "[\n  \"Mia Carter\",\n  \"Ethan Patel\",\n  \"Aria Cole\"\n]", note: "Your names will be different." },
    uses: [
      ["Mock-ups and demos", "Fill a table or a chat design with believable names."],
      ["Software testing", "Create sample users without using real people's data."],
      ["Stories and games", "Name a minor character quickly."]
    ],
    limits: ["Names come from 8 first names and 8 last names, so long lists contain repeats.", "No choice of gender, country or style.", "The result is a JSON list."],
    fixes: [
      ["The same name appears twice", "The name set is small. Ask for fewer names, or remove the duplicate."],
      ["I need plain text, one name per line", "Remove the brackets, quotes and commas with find and replace in your editor."],
      ["I need hundreds of names", "Use a library such as Faker, which creates large sets in many languages."]
    ],
    faqs: [
      ["Are these names of real people?", "They are random combinations of common names. Real people may share them by chance."],
      ["Can I use the names in a book or game?", "Yes. Common names are free to use. For a main character, search the full name first to avoid a well-known person."],
      ["Can I choose names from one country?", "Not in this version. The list mixes common English and Indian names."],
      ["Is this good for baby names?", "No. The set is small and shows no meaning or origin. A baby name book or national statistics will serve you better."],
      ["How do I create complete test users?", "Combine this list with the fake address and fake email generators."]
    ],
    related: ["fake-address-generator", "fake-email-generator", "username-generator", "business-name-generator"]
  }),
  "fake-address-generator": defineContent({
    title: "Fake Address Generator - US, UK, India & Canada",
    description: "Generate a made-up US, UK, Indian or Canadian address for testing forms and demos, with a postal code in the right format.",
    h1: "Fake Address Generator for Testing",
    intro: "Create a sample address with a street, a city and a postal code in the right format for the country. It is meant for testing software and filling mock-ups.",
    keyword: "fake address generator",
    keywords: ["random address generator", "sample us address", "test address for forms", "dummy address"],
    howTo: "How to generate a sample address",
    steps: [
      ["Enter a country", "US, UK, India or Canada, as a name or a code such as IN. Leave it empty for the US."],
      ["Run the tool", "You get one address on a single line."],
      ["Repeat for more", "Run it again for each address you need."]
    ],
    example: { input: "UK", output: "4127 Cedar Rd, Leeds, UK PC7 9PG", note: "Your address will be different." },
    uses: [
      ["Form testing", "Check that an address field accepts and stores normal input."],
      ["Demos and screenshots", "Show a product without a customer's data."],
      ["Database samples", "Fill a development database with neutral records."]
    ],
    limits: ["Street and postal code are random and do not match the city.", "No state, province or phone number.", "Other countries give a US-style address.", "Street names are English for every country."],
    fixes: [
      ["A shop or map rejects the address", "It checks that addresses exist, and this one does not. For payment tests, use the test addresses in your provider's documentation."],
      ["The form wants a state", "Add one yourself. The generator does not include it."],
      ["The postcode does not match the city", "Only the format is right. Tests that check the match need real public data."]
    ],
    faqs: [
      ["Are these real addresses?", "No. The parts are combined at random. A combination could match a real place by accident, so never send mail to it."],
      ["Can I use a fake address to order something?", "No. Giving a false address for orders, accounts or official forms can be fraud. Use these for testing only."],
      ["Which postal code formats are used?", "Five digits for the US, six digits for India, the A1A 1A1 pattern for Canada and a common UK postcode pattern."],
      ["Can I generate many addresses at once?", "Not here. For bulk data, use a library such as Faker."],
      ["Why not test with real customer data?", "Privacy laws such as the GDPR limit its use, and test systems are often less well protected."]
    ],
    related: ["random-name-generator", "fake-email-generator", "random-number-generator", "json-to-csv-converter"]
  }),
  "fake-email-generator": defineContent({
    title: "Fake Email Generator - Random Email Addresses for Tests",
    description: "Free random email generator: create up to 30 fake email addresses to test forms and databases. Addresses only, no inbox. Copy the list in one click.",
    h1: "Fake Email Generator - Random Email Addresses for Testing",
    intro: "Generate a list of random, realistic email addresses to test sign-up forms, imports and databases. This tool makes addresses only. It does not provide an inbox.",
    keyword: "fake email generator",
    keywords: ["random email generator", "email address generator", "email username generator", "dummy email addresses for testing", "test email generator"],
    howTo: "How to generate test email addresses",
    steps: [
      ["Add a name if you like", "It is used as the first part of every address."],
      ["Choose a domain", "example.com is reserved for examples and tests, so nobody receives mail sent there."],
      ["Choose how many and run", "Up to 30 addresses, one per line."]
    ],
    example: { input: "Name: qa, domain: example.com, how many: 3", output: "qa42@example.com\nqa@example.com\nqa3817@example.com", note: "The numbers will be different." },
    uses: [
      ["Form validation", "Check that normal addresses are accepted."],
      ["Database samples", "Fill a user table without real contacts."],
      ["Screenshots", "Show a product without personal data."]
    ],
    limits: ["No inbox: you cannot receive a confirmation message.", "Up to 30 addresses per run.", "Some domains in the list, such as mailinator.com, belong to real services."],
    fixes: [
      ["I need to receive a verification mail", "Use a testing inbox such as Mailpit or Mailtrap, or add +test to your own address, as in you+test@gmail.com."],
      ["The site rejects the address", "Many sites block disposable domains such as mailinator.com."],
      ["I got fewer addresses than I asked for", "With a fixed name there are fewer combinations. Run it again or leave the name empty."]
    ],
    faqs: [
      ["How do I generate an email address from a name?", "Type the name in the first field. It becomes the part before the @ sign, with random numbers added to most addresses so that they differ. Leave it empty to get random first and last names."],
      ["Can I receive email at these addresses?", "No. This tool only writes addresses. It does not create mailboxes."],
      ["Why should I use example.com?", "It is reserved for documentation and testing (RFC 2606), so your test mail cannot reach a real person."],
      ["Is it safe to use mailinator.com addresses?", "Anyone can read a public Mailinator inbox. Never use one for an account that matters."],
      ["Can test emails hurt my domain?", "Yes, if your system really sends to addresses that do not exist. Bounces damage your sender reputation, so turn off sending in test systems."],
      ["How do I test invalid addresses?", "Add some by hand, such as name@, @example.com and name@example, and check that your form rejects them."]
    ],
    related: ["random-name-generator", "fake-address-generator", "regex-tester", "username-generator"]
  })
};
