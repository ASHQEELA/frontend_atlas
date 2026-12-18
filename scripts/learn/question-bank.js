/* Added questions. Each module now has 5 or more. Source: tools/qbank.py */
(function(){var A=window.ATLAS_ACADEMY;if(!A)return;if(A.__bank)return;A.__bank=true;A.questions=A.questions.concat([
{
"id": "q-m01-1",
"module": 1,
"prompt": "Which part of a web page defines its structure and meaning?",
"options": [
"CSS",
"HTML",
"JavaScript",
"HTTP headers"
],
"correct": 1,
"explanation": "HTML defines structure and meaning. CSS controls presentation and JavaScript controls behavior. Keeping the three apart makes pages easier to change and to read with assistive technology."
},
{
"id": "q-m01-2",
"module": 1,
"prompt": "The browser reads HTML and builds an in-memory tree you can change with script. What is that tree called?",
"options": [
"The render tree",
"The DOM",
"The virtual DOM",
"The call stack"
],
"correct": 1,
"explanation": "The Document Object Model (DOM) is the tree of nodes built from your HTML. The render tree is built later from the DOM plus styles, and the virtual DOM is a library idea."
},
{
"id": "q-m01-3",
"module": 1,
"prompt": "A page works without JavaScript and then gains extra features when script loads. What is this approach called?",
"options": [
"Server-side rendering",
"Progressive enhancement",
"Hydration",
"Code splitting"
],
"correct": 1,
"explanation": "Progressive enhancement starts with working HTML and adds layers on top. It keeps the core task available when script fails or loads slowly."
},
{
"id": "q-m02-1",
"module": 2,
"prompt": "You need to learn how people group your menu items. Which research method fits best?",
"options": [
"A/B test",
"Card sorting",
"Heatmap",
"Load test"
],
"correct": 1,
"explanation": "Card sorting asks people to group items into categories they choose. It shows the mental model that your navigation should match."
},
{
"id": "q-m02-2",
"module": 2,
"prompt": "Which method checks whether people can find an item in a proposed menu structure before you build any screen?",
"options": [
"Tree testing",
"Usability benchmarking",
"Visual regression",
"Session replay"
],
"correct": 0,
"explanation": "Tree testing gives people a text-only menu tree and a task. It isolates findability from visual design."
},
{
"id": "q-m02-3",
"module": 2,
"prompt": "A navigation label says 'Solutions' and users keep clicking the wrong item. What is the best first fix?",
"options": [
"Move the menu to the footer",
"Use a plain label that names the content, then retest",
"Add an animation to the menu",
"Hide the menu until hover"
],
"correct": 1,
"explanation": "Vague labels are a common cause of wrong clicks. Rename to a word that matches the user's language, then test again to confirm the change helped."
},
{
"id": "q-m03-1",
"module": 3,
"prompt": "Which change makes a page's visual hierarchy clearer?",
"options": [
"Give every heading the same size",
"Vary size, weight and spacing to show importance",
"Use five accent colors",
"Center all text"
],
"correct": 1,
"explanation": "Hierarchy comes from contrast between levels. Size, weight, color and space show what to read first."
},
{
"id": "q-m03-2",
"module": 3,
"prompt": "Body text is set in lines of about 130 characters. What is the usual fix?",
"options": [
"Increase letter spacing",
"Limit the line length to roughly 45 to 75 characters",
"Use all caps",
"Reduce the line height to 1"
],
"correct": 1,
"explanation": "Very long lines make the eye lose its place. A measure of about 45 to 75 characters, set with max-width in ch, reads comfortably."
},
{
"id": "q-m03-3",
"module": 3,
"prompt": "Which spacing choice groups related controls best?",
"options": [
"Equal gaps between every element",
"Small gaps inside a group and larger gaps between groups",
"Random gaps",
"No gaps, with borders only"
],
"correct": 1,
"explanation": "The proximity principle says near items read as related. Tighter spacing inside a group and wider spacing between groups shows structure without extra lines."
},
{
"id": "q-m04-1",
"module": 4,
"prompt": "Which section usually belongs directly under a landing page hero?",
"options": [
"Legal footer links",
"Proof such as logos, numbers or quotes",
"A cookie policy",
"The sitemap"
],
"correct": 1,
"explanation": "After a promise, visitors look for evidence. Proof near the hero builds trust before they scroll further."
},
{
"id": "q-m04-2",
"module": 4,
"prompt": "Which element marks the site-wide block of links at the bottom of a page?",
"options": [
"<aside>",
"<footer>",
"<section>",
"<article>"
],
"correct": 1,
"explanation": "The footer element, when it is a direct child of body, is the contentinfo landmark. Screen reader users can jump straight to it."
},
{
"id": "q-m04-3",
"module": 4,
"prompt": "How many primary calls to action should a section have?",
"options": [
"As many as possible",
"One",
"Five",
"None"
],
"correct": 1,
"explanation": "One clear primary action reduces choice effort (Hick's law) and lets the page lead people in one direction. Secondary actions stay visually quieter."
},
{
"id": "q-m05-1",
"module": 5,
"prompt": "A user must pick exactly one of four visible options. Which control fits best?",
"options": [
"Checkboxes",
"Radio buttons in a fieldset",
"A toggle switch",
"A slider"
],
"correct": 1,
"explanation": "Radio buttons show all options at once and allow one choice. Wrap them in a fieldset with a legend so the question is announced."
},
{
"id": "q-m05-2",
"module": 5,
"prompt": "Which component fits content that must interrupt the task and needs a decision?",
"options": [
"Tooltip",
"Modal dialog",
"Breadcrumb",
"Accordion"
],
"correct": 1,
"explanation": "A modal dialog blocks the page until the person responds. Use it for decisions that cannot wait, and not for information that could sit inline."
},
{
"id": "q-m05-3",
"module": 5,
"prompt": "What is the difference between tabs and an accordion?",
"options": [
"None",
"Tabs show one panel at a time in one place, an accordion stacks panels that expand in place",
"Accordions need JavaScript, tabs do not",
"Tabs are only for mobile"
],
"correct": 1,
"explanation": "Tabs swap views within a fixed area. Accordions let people open several sections and work well for FAQs and narrow screens."
},
{
"id": "q-m06-1",
"module": 6,
"prompt": "Which pair of states must every interactive control show for keyboard users?",
"options": [
"Hover and visited",
"Focus and disabled",
"Print and landscape",
"Hover and loading"
],
"correct": 1,
"explanation": "Keyboard users need a visible focus state to know where they are. A disabled state tells everyone a control is not available."
},
{
"id": "q-m06-2",
"module": 6,
"prompt": "A save request takes two seconds. What is the best feedback?",
"options": [
"Nothing, then a toast",
"A pending state on the button and a clear confirmation after success",
"A full-screen spinner for every save",
"Disable the whole page"
],
"correct": 1,
"explanation": "Show progress where the action happened and block duplicate submits. Confirm the result in words, such as 'Changes saved'."
},
{
"id": "q-m06-3",
"module": 6,
"prompt": "An empty list shows only a blank area. What should it contain?",
"options": [
"Nothing, empty is fine",
"What is missing, why it matters and one next action",
"A random illustration",
"An error message"
],
"correct": 1,
"explanation": "An empty state is a chance to guide. Say what belongs there and offer a single action to fill it."
},
{
"id": "q-m07-1",
"module": 7,
"prompt": "Which layer of tokens do components consume?",
"options": [
"Primitive tokens such as blue-600",
"Semantic tokens such as action-primary",
"Hard-coded hex values",
"Browser defaults"
],
"correct": 1,
"explanation": "Semantic tokens carry intent, so you can change a theme by remapping them. Primitives hold raw values and sit one layer below."
},
{
"id": "q-m07-2",
"module": 7,
"prompt": "Why does a design system version its components?",
"options": [
"To make the repo bigger",
"So teams can adopt changes on their schedule and see breaking changes",
"To hide old code",
"Because npm requires it"
],
"correct": 1,
"explanation": "Semantic versioning tells consumers whether an update is a fix, a feature or a breaking change. It makes upgrades predictable."
},
{
"id": "q-m07-3",
"module": 7,
"prompt": "A team forks a shared button and edits its padding locally. What is the main long-term cost?",
"options": [
"Larger bundle only",
"Drift, since fixes in the original no longer reach the copy",
"Slower typing",
"None"
],
"correct": 1,
"explanation": "Forks split the system into variants that nobody tracks. Request a variant or token in the shared component instead."
},
{
"id": "q-m08-1",
"module": 8,
"prompt": "A grid or flex child with long text overflows its container. Which declaration often fixes it in a flex row?",
"options": [
"min-width: 0 on the child",
"float: left",
"position: fixed",
"z-index: 10"
],
"correct": 0,
"explanation": "Flex items default to min-width: auto, so they refuse to shrink below their content. Setting min-width: 0 lets text wrap or truncate."
},
{
"id": "q-m08-2",
"module": 8,
"prompt": "Which CSS function sets a heading size that scales between a minimum and maximum?",
"options": [
"clamp()",
"calc() alone",
"var()",
"url()"
],
"correct": 0,
"explanation": "clamp(min, preferred, max) keeps a fluid value within safe bounds, for example clamp(1.75rem, 1.2rem + 2.5vw, 3rem)."
},
{
"id": "q-m08-3",
"module": 8,
"prompt": "You must lay out items in rows and columns at once. Which layout mode fits?",
"options": [
"Flexbox",
"Grid",
"Float",
"Table-cell"
],
"correct": 1,
"explanation": "Grid controls two dimensions together. Flexbox arranges items along one axis at a time."
},
{
"id": "q-m09-1",
"module": 9,
"prompt": "In the critical rendering path, what combines the DOM with styles?",
"options": [
"The call stack",
"The render tree",
"The service worker",
"The cookie jar"
],
"correct": 1,
"explanation": "The browser merges the DOM and CSSOM into a render tree of visible boxes, then runs layout, paint and compositing."
},
{
"id": "q-m09-2",
"module": 9,
"prompt": "Which two properties can usually be animated without triggering layout?",
"options": [
"width and height",
"transform and opacity",
"top and left",
"margin and padding"
],
"correct": 1,
"explanation": "Transform and opacity can run on the compositor, so they avoid layout and often paint. That keeps animation smooth."
},
{
"id": "q-m09-3",
"module": 9,
"prompt": "What does a long-running synchronous function do to the page?",
"options": [
"Nothing",
"Blocks the main thread, so input and rendering wait",
"Speeds up rendering",
"Moves work to a worker"
],
"correct": 1,
"explanation": "JavaScript runs on one main thread. A long task delays clicks and painting, which hurts Interaction to Next Paint."
},
{
"id": "q-m10-1",
"module": 10,
"prompt": "Where should state that only one component uses live?",
"options": [
"In global state",
"In that component or its closest parent",
"In localStorage",
"In a cookie"
],
"correct": 1,
"explanation": "Keep state close to where it is used. Lifting it only when siblings need it avoids needless coupling and re-renders."
},
{
"id": "q-m10-2",
"module": 10,
"prompt": "What is a benefit of organizing code by feature, not by file type?",
"options": [
"Fewer files",
"Related code changes together and ownership is clear",
"Faster builds always",
"No tests needed"
],
"correct": 1,
"explanation": "A feature folder holds components, hooks, styles and tests for one capability. Changes stay local and review is easier."
},
{
"id": "q-m10-3",
"module": 10,
"prompt": "Which rule keeps module dependencies healthy?",
"options": [
"Everything imports everything",
"Dependencies point one way, with no circular imports",
"Use only default exports",
"Avoid TypeScript"
],
"correct": 1,
"explanation": "Circular imports cause load-order bugs and hide design problems. A clear direction makes modules testable."
},
{
"id": "q-m11-1",
"module": 11,
"prompt": "What does 'stale-while-revalidate' do?",
"options": [
"Blocks until fresh data arrives",
"Shows cached data at once and refreshes it in the background",
"Deletes the cache",
"Retries forever"
],
"correct": 1,
"explanation": "The user sees data immediately and the app updates it when the new response arrives. It improves perceived speed."
},
{
"id": "q-m11-2",
"module": 11,
"prompt": "A list has 50,000 records. How should the client load it?",
"options": [
"Fetch all at once",
"Paginate or use cursors, and filter on the server",
"Store it in a cookie",
"Use alert()"
],
"correct": 1,
"explanation": "Send only what the screen needs. Server-side pagination and filtering keep payloads and render cost small."
},
{
"id": "q-m11-3",
"module": 11,
"prompt": "A request fails because the network drops. What should the UI show?",
"options": [
"Nothing",
"A message that says what failed and offers a retry, while keeping entered data",
"A blank page",
"The stack trace"
],
"correct": 1,
"explanation": "Plain recovery text and a retry path keep people moving. Never discard what they typed."
},
{
"id": "q-m12-1",
"module": 12,
"prompt": "Which attribute helps browsers fill a postal code field?",
"options": [
"autocomplete=\"postal-code\"",
"name=\"x\"",
"type=\"text\" only",
"placeholder"
],
"correct": 0,
"explanation": "Standard autocomplete tokens let the browser and password managers fill fields correctly. This also supports WCAG 1.3.5."
},
{
"id": "q-m12-2",
"module": 12,
"prompt": "When should inline validation usually run first?",
"options": [
"On every keystroke",
"After the person leaves the field (blur)",
"Only on page load",
"Never"
],
"correct": 1,
"explanation": "Validating on blur avoids showing errors while someone is still typing. Re-validate on change once an error exists."
},
{
"id": "q-m12-3",
"module": 12,
"prompt": "A long form fails on submit with five errors. What helps most?",
"options": [
"A single alert()",
"An error summary at the top that links to each field, plus inline messages",
"Clearing the form",
"Scrolling to the footer"
],
"correct": 1,
"explanation": "A linked summary gives an overview and quick navigation. Inline messages stay beside each field."
},
{
"id": "q-m13-1",
"module": 13,
"prompt": "Which three things must assistive technology expose for a control?",
"options": [
"Name, role and value or state",
"Color, size and shape",
"Font, weight and style",
"Path, query and hash"
],
"correct": 0,
"explanation": "WCAG 4.1.2 asks for name, role and state or value. Native elements provide these by default."
},
{
"id": "q-m13-2",
"module": 13,
"prompt": "Which WCAG 2.2 AA contrast ratio applies to normal body text?",
"options": [
"2:1",
"3:1",
"4.5:1",
"7:1"
],
"correct": 2,
"explanation": "Normal text needs 4.5:1. Large text needs 3:1. AAA raises normal text to 7:1."
},
{
"id": "q-m13-3",
"module": 13,
"prompt": "What is the safest way to make a clickable control keyboard accessible?",
"options": [
"Add tabindex to a div and key handlers",
"Use a native button or link",
"Add role=\"button\" only",
"Use onclick on a span"
],
"correct": 1,
"explanation": "A native button comes with focus, Enter and Space handling, a role and a name. Rebuilding that in a div is error-prone."
},
{
"id": "q-m14-1",
"module": 14,
"prompt": "Which Core Web Vital measures how quickly the main content appears?",
"options": [
"CLS",
"LCP",
"INP",
"TTFB only"
],
"correct": 1,
"explanation": "Largest Contentful Paint measures when the largest visible element renders. The good threshold is 2.5 seconds or less."
},
{
"id": "q-m14-2",
"module": 14,
"prompt": "Which Core Web Vital replaced First Input Delay in March 2024?",
"options": [
"Interaction to Next Paint (INP)",
"Total Blocking Time",
"Speed Index",
"First Paint"
],
"correct": 0,
"explanation": "INP measures responsiveness across all interactions in a visit. A good value is 200 ms or less."
},
{
"id": "q-m14-3",
"module": 14,
"prompt": "Which image should NOT be lazy-loaded?",
"options": [
"Images below the fold",
"The hero image that is the LCP element",
"Thumbnails in a long list",
"Avatars far down the page"
],
"correct": 1,
"explanation": "Lazy-loading the LCP image delays it. Load it eagerly and use fetchpriority=\"high\"."
},
{
"id": "q-m15-1",
"module": 15,
"prompt": "Which practice best prevents cross-site scripting when showing user text?",
"options": [
"Insert it with innerHTML",
"Insert it with textContent or use framework escaping",
"Strip the word script",
"Trust it if it came from your API"
],
"correct": 1,
"explanation": "textContent treats input as text, never as markup. Framework templates escape by default, so avoid bypass APIs."
},
{
"id": "q-m15-2",
"module": 15,
"prompt": "What does a Content Security Policy do?",
"options": [
"Speeds up the site",
"Limits which sources of script, style and other content the browser may load",
"Encrypts cookies",
"Compresses images"
],
"correct": 1,
"explanation": "A CSP reduces the impact of injected scripts by allowing only trusted sources. It complements output escaping and does not replace it."
},
{
"id": "q-m15-3",
"module": 15,
"prompt": "Where is it safest to keep a session token against script theft?",
"options": [
"localStorage",
"An HttpOnly, Secure, SameSite cookie",
"A global variable",
"The URL"
],
"correct": 1,
"explanation": "HttpOnly cookies are not readable by JavaScript, so an XSS bug cannot read them directly. Secure and SameSite add more protection."
},
{
"id": "q-m16-1",
"module": 16,
"prompt": "Which element does a search result most often use as its clickable headline?",
"options": [
"<title>",
"<meta name=\"keywords\">",
"<h6>",
"<noscript>"
],
"correct": 0,
"explanation": "The title element is the main source of the result headline. Write a unique, accurate title for each page."
},
{
"id": "q-m16-2",
"module": 16,
"prompt": "How do you ask search engines not to index a page?",
"options": [
"Add robots.txt Disallow only",
"Add a meta robots noindex tag or header",
"Delete the sitemap",
"Use a canonical to itself"
],
"correct": 1,
"explanation": "A noindex directive tells crawlers to keep a page out of results. A robots.txt Disallow blocks crawling, and a blocked page can still appear if it is linked."
},
{
"id": "q-m16-3",
"module": 16,
"prompt": "What is the role of a sitemap.xml file?",
"options": [
"Speeds up the page",
"Lists URLs you want crawlers to discover",
"Hides URLs",
"Sets cookies"
],
"correct": 1,
"explanation": "A sitemap helps crawlers find pages, especially new or deep ones. It does not guarantee indexing."
},
{
"id": "q-m17-1",
"module": 17,
"prompt": "Testing Library recommends querying elements by what?",
"options": [
"CSS class names",
"Role, label and text a user perceives",
"Auto-generated ids",
"DOM depth"
],
"correct": 1,
"explanation": "Queries such as getByRole mirror how people and assistive technology find elements. They survive refactors that change classes."
},
{
"id": "q-m17-2",
"module": 17,
"prompt": "A test passes on some runs and fails on others with no code change. What is it called?",
"options": [
"A regression",
"A flaky test",
"A snapshot",
"A mock"
],
"correct": 1,
"explanation": "Flaky tests usually come from timing, shared state or network. Fix the cause, since retries only hide it."
},
{
"id": "q-m17-3",
"module": 17,
"prompt": "Which tool measures real browser behavior across Chromium, Firefox and WebKit in end-to-end tests?",
"options": [
"Playwright",
"Prettier",
"ESLint",
"Sass"
],
"correct": 0,
"explanation": "Playwright drives all three engines. Pair it with axe for automated accessibility checks."
},
{
"id": "q-m18-1",
"module": 18,
"prompt": "Why do build tools add a content hash to file names such as app.3f9c2a.js?",
"options": [
"To make files smaller",
"So files can be cached for a year and still update when content changes",
"To hide source code",
"Because Git needs it"
],
"correct": 1,
"explanation": "A new hash creates a new URL, so long-lived caching (immutable) never serves stale code."
},
{
"id": "q-m18-2",
"module": 18,
"prompt": "What is a feature flag used for?",
"options": [
"Styling",
"Turning a feature on or off without a new deploy",
"Compressing images",
"Routing"
],
"correct": 1,
"explanation": "Flags let you release code dark, test with a small group and switch off quickly if something breaks."
},
{
"id": "q-m18-3",
"module": 18,
"prompt": "Which values must never be committed to a public repository?",
"options": [
"Public API URLs",
"Secrets such as API keys and tokens",
"Package names",
"README text"
],
"correct": 1,
"explanation": "Keep secrets in environment variables or a secret manager. Anything shipped to the browser is public, so keep server-only secrets on the server."
},
{
"id": "q-m19-1",
"module": 19,
"prompt": "A table shows 10,000 rows and scrolls slowly. Which technique helps most?",
"options": [
"Virtualization that renders only visible rows",
"More CSS",
"A larger font",
"Autoplay"
],
"correct": 0,
"explanation": "Virtualization mounts only the rows in view. DOM size and render cost stay small."
},
{
"id": "q-m19-2",
"module": 19,
"prompt": "What does a compound component pattern do?",
"options": [
"Merges CSS files",
"Lets related parts such as Tabs, Tab and Panel share state through context",
"Compresses props",
"Avoids children"
],
"correct": 1,
"explanation": "Compound components give a flexible, declarative API. The parent holds shared state and the children read it."
},
{
"id": "q-m19-3",
"module": 19,
"prompt": "A search box calls the API on every keystroke. What reduces load?",
"options": [
"Debounce the input",
"Increase font size",
"Remove the input",
"Use a longer URL"
],
"correct": 0,
"explanation": "Debouncing waits for a pause in typing before sending the request. Cancel superseded requests too."
},
{
"id": "q-m20-1",
"module": 20,
"prompt": "On a dashboard, which color use is most accessible for a status?",
"options": [
"Red and green only",
"Color plus an icon and text label",
"Color only, with brand blue",
"Blinking color"
],
"correct": 1,
"explanation": "About 1 in 12 men have a color vision deficiency. Never rely on color alone for meaning."
},
{
"id": "q-m20-2",
"module": 20,
"prompt": "A chart shows eight categories in similar greens. What is the problem?",
"options": [
"No problem",
"Series are hard to tell apart, so vary hue and lightness and add labels or shapes",
"Too much contrast",
"The chart is too accurate"
],
"correct": 1,
"explanation": "Categorical data needs distinguishable marks. Add direct labels, patterns or shapes."
},
{
"id": "q-m20-3",
"module": 20,
"prompt": "Which technology fits live updates that flow one way from server to browser?",
"options": [
"Server-sent events",
"FTP",
"Cookies",
"iframes"
],
"correct": 0,
"explanation": "Server-sent events keep one HTTP connection open for server pushes. Use WebSockets when you need two-way messages."
},
{
"id": "q-m21-1",
"module": 21,
"prompt": "What makes a requirement testable?",
"options": [
"It uses words like 'nice'",
"It states an observable condition that passes or fails",
"It is long",
"It has a logo"
],
"correct": 1,
"explanation": "'Search shows results within 2 seconds for 95 percent of queries' can be verified. Vague goals cannot."
},
{
"id": "q-m21-2",
"module": 21,
"prompt": "What should a project README include first?",
"options": [
"Credits only",
"What the project does and how to run it",
"The commit history",
"A license text only"
],
"correct": 1,
"explanation": "Readers decide in seconds. Start with purpose and quick start, then add decisions, tests and limits."
},
{
"id": "q-m21-3",
"module": 21,
"prompt": "How do you show that a capstone meets its accessibility goal?",
"options": [
"Say it is accessible",
"Keep axe results, keyboard test notes and screenshots as evidence",
"Remove the report",
"Skip testing"
],
"correct": 1,
"explanation": "Evidence lets a reviewer repeat your checks. Automated tools catch only part of the issues, so include manual notes."
},
{
"id": "q-m22-1",
"module": 22,
"prompt": "Which duration range suits a small component transition such as a toggle?",
"options": [
"1 to 2 seconds",
"About 100 to 250 ms",
"5 seconds",
"0 ms always"
],
"correct": 1,
"explanation": "Small, frequent interactions feel immediate at about 100 to 250 ms. Larger surfaces can take up to about 350 ms."
},
{
"id": "q-m22-2",
"module": 22,
"prompt": "Which easing suits an element entering the screen?",
"options": [
"ease-out",
"ease-in",
"linear",
"step-end"
],
"correct": 0,
"explanation": "Ease-out starts fast and settles gently, which feels responsive for entrances. Use ease-in for exits."
},
{
"id": "q-m22-3",
"module": 22,
"prompt": "What does prefers-reduced-motion: reduce ask you to do?",
"options": [
"Remove all feedback",
"Cut large movement and keep clear state changes, for example with opacity",
"Double the speed",
"Turn off CSS"
],
"correct": 1,
"explanation": "The setting signals that motion causes discomfort. Replace travel and parallax with fades and keep meaning intact."
}
]);})();
