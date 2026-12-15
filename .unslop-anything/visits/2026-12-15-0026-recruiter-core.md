```text
Dr. Unslopovich's diagnosis
Verdict: The dashboard reports a pipeline nobody measured, its "Review" buttons open candidates who don't exist, and the real applicant list opens with the weakest candidates on top.
Stack: Next.js 16 (App Router), React 19, Tailwind 4, shadcn/radix, framer-motion. Web app (recruiter and candidate workspaces) plus a marketing site.
Reviewed: Login (first run), recruiter dashboard, recruiter applicants list. Top tasks: sign in, see what needs attention, review ranked applicants for a job. From code only; the app was not run.
Score: 8/24 Intensive care  Task path 1 · Truth 0 · Native fit ~2 · States ~2 · Access ~1 · Specificity 2
Performance: Not profiled. Static leads: applicant search fires one API request per keystroke (no debounce); five count-up timers run 60 state updates each on every dashboard load.

Critical
- components/recruiter/dashboard/StatsRow.tsx:227-262 Every stat is a hard-coded string ("248 Total Applicants", "+34 today", "8.4 Avg Days to Hire", "-2.1 days vs last month"). Every recruiter sees the same invented numbers, whatever their pipeline holds. -> Load real counts from the API, or remove the row until there is an endpoint.
- components/recruiter/dashboard/WelcomeBanner.tsx:58-134 The funnel (248 > 180 > 38 > 4) is hard-coded as well and shown as this recruiter's data. -> Same: real numbers or nothing.
- components/recruiter/dashboard/RecentApplications.tsx:129-184 Six invented candidates with invented match scores. "Review" goes to /recruiter/applicants/1 through /6, ids that don't exist, so the main call to action on the home screen is a dead end. -> Fetch the latest applications across the recruiter's jobs; show an empty state when there are none.
- components/recruiter/applicants/RecruiterApplicantsPage.tsx:44 Sort order starts at "desc" on rankPosition. The backend default is "asc" (application.service.ts:273), so the list opens with the lowest-ranked candidates first, and candidates with no rank (nulls sort first under DESC in Postgres) above them. This is the product's core promise, AI ranking, shown upside down. -> Start sortOrder at "asc" for rankPosition (and "desc" for matchScore and appliedAt).
- components/recruiter/applicants/ApplicantTable.tsx:370,421 The column labeled "Experience" shows the applied date and sorts by appliedAt. Recruiters will read a date as years of experience, or look for experience that isn't there. -> Rename it "Applied", or show real experience.
- components/ui/FormInput.tsx:38,50 The <label> isn't tied to the <input> (no htmlFor/id; LoginForm passes no id). Email and password have no accessible name beyond the placeholder, and the error text isn't linked through aria-describedby. Affects every form that uses FormInput. -> Generate an id with useId(), set htmlFor, and add aria-invalid and aria-describedby for the error.
- components/auth/SocialLogin.tsx:4-10 "Continue with Google" and "Continue with LinkedIn" only console.log. Two of the three sign-in paths do nothing. -> Wire them up, or remove them along with the "OR" divider until they work.
- components/recruiter/applicants/RecruiterApplicantsWorkspace.tsx:123-130 Any load error replaces the whole workspace, search and filters included, with a red box and no retry. A bad search or one failed request leaves the recruiter with only a page reload. -> Keep the toolbar mounted, show the error inline above the table, and add a "Try again" button.

Noticeable
- components/recruiter/dashboard/ActiveJobsOverview.tsx:17-28 There is no catch, so a failed request shows "No active jobs found." The panel is titled "Active Job Posts" but lists the four newest jobs in any status, Closed included (line 74-78). -> Catch and show an error with retry; filter to published jobs or retitle the panel "Recent jobs".
- components/recruiter/layout/RecruiterTopNav.tsx:50,115-160 hasUnreadNotifications = true is hard-coded, and the menu lists canned items ("John Doe applied for Senior Developer"). The red dot never clears and the notifications are fake. -> Wire them to real notifications or hide the bell.
- components/recruiter/applicants/RecruiterApplicantsPage.tsx:41-45 The selected job, search, status, sort and page live only in React state. Back from an applicant detail page lands on the first job with filters reset, and a filtered view can't be shared. -> Keep them in the URL with useSearchParams and router.replace.
- components/recruiter/applicants/RecruiterApplicantsPage.tsx:235-267 Retry Failed has try/finally with no catch. If the retry request fails, the spinner stops and nothing is said. -> Catch it and show the error next to the button.
- components/recruiter/applicants/ApplicantTable.tsx:353-362 The "Candidate" header sorts by rank. Clicking a name column to sort by rank surprises people. -> Add a "Rank" column (the #rank already renders under Match) and make that one sortable.
- components/recruiter/applicants/RecruiterApplicantsHeader.tsx:384 Bulk Upload links to /recruiter/applicants/bulk-upload without the selected job, so the recruiter picks the same job again on the next page. -> Pass ?jobId= and preselect it.
- components/auth/LoginForm.tsx:167-189 The "Remember me" checkbox is never sent to login(). A control that looks real and does nothing. -> Implement it or remove it.
- components/auth/LoginForm.tsx:100-106 Login failure shows only as a toast that disappears, an error the user has to act on. -> Show it inline above the button (role="alert") and keep the toast for success, if at all.
- components/ui/FormInput.tsx:50-58 No autoComplete ("email", "current-password"), so password managers have to guess. The `pr-${...}` class is built at runtime, so Tailwind never generates pr-11 and the password text runs under the eye toggle. -> Add an autoComplete prop and use a static class: showToggle ? "pr-11" : "pr-4".
- components/recruiter/layout/RecruiterTopNav.tsx:105,245 Notification and profile menus close only when the backdrop div is clicked. No Escape, no aria-expanded, and focus doesn't move into the menu. -> Use the radix DropdownMenu/Popover already in the project.
- components/recruiter/applicants/RecruiterApplicantsWorkspace.tsx:205 The search field is labeled only by its placeholder. -> Add aria-label="Search applicants" or a visually hidden label.
- components/recruiter/dashboard/WelcomeBanner.tsx:31 "Good morning, {name} 👋" shows at any hour and takes the top of the dashboard; StatsRow.tsx:202-207 fades, lifts on hover and counts up from zero. That's the generated dashboard template: greeting, stat cards, count-up. -> Open on what needs action today: new applicants to review, interviews today, jobs with failed AI processing.

Minor
- transition-all used 17 times in scope (e.g. ApplicantTable.tsx:347, RecruiterApplicantsHeader.tsx:371) -> name the properties.
- Hover-scale and lift on cards and buttons (SocialLogin.tsx:20, RecruiterApplicantsHeader.tsx:385, StatsRow.tsx:206) -> drop it.
- Tracked caps labels: RecruiterApplicantsHeader.tsx:401, RecruiterApplicantsWorkspace.tsx:174-190, table headers ApplicantTable.tsx:352-394 -> sentence case.
- Developer copy on screen: "{n} applications loaded from the API." (RecruiterApplicantsWorkspace.tsx:263) and "load the matching recruiter applications" (line 116) -> "{n} applicants".
- Cards inside cards: the table section has its own border and shadow inside a bordered, shadowed wrapper (RecruiterApplicantsWorkspace.tsx:257 + ApplicantTable.tsx:347).
- Decorative blobs: LeftPanel.tsx:16, WelcomeBanner.tsx:140. LeftPanel.tsx:61 floats the sample card forever, with no reduced-motion check.
- Brand cyan hard-coded as #00C2D1 in RecruiterSidebar.tsx:141-193 next to the --color-cyan token (#06B6D4): two cyans.
- 4 more (duplicate View/Manage buttons to the same URL in ActiveJobsOverview.tsx:87-98; dashboard buttons use router.push instead of links, so they can't open in a new tab; dark-mode tokens defined but every surface hard-codes bg-white; artificial 500 ms wait after login at LoginForm.tsx:91).

Ask first
- components/recruiter/dashboard/* Replace the greeting, stat row and funnel with a "needs attention" list. This changes what recruiters see first on their home screen.
- components/auth/LeftPanel.tsx:73-115 The sample candidate "Ayesha Khan, 94%" on the sign-in panel. Fine as an illustration if it's labeled as an example; confirm it isn't meant to look like real data.

Worth keeping
- Syne headings on midnight/navy with a cyan accent: a real identity, not the default zinc-and-indigo.
- The applicants page handles loading, empty, error and processing states, and uses native <select>, <button> and <Link> throughout.
- The AI Processing panel (completed, processing and failed counts plus retry) is specific to this product and worth building the screen around.
- Server-side pagination, sort and search, and isMounted guards against stale responses.

Not checked
- Performance not profiled (no Lighthouse or DevTools run).
- Nothing was rendered: no screenshots at 375/768/1280/1920, no dark mode, no 200% zoom, no contrast measurement, no keyboard walk-through. Native fit, States and Access are estimates from code.
- Detector covered only the scoped folders. Hits in ApplicantFilters.tsx and CandidateCard.tsx were set aside: nothing imports them.
- Candidate workspace, interview room, public site and landing page are out of scope. (candidate/dashboard/WelcomeBanner.tsx:17 hard-codes "Good morning, Ayesha 👋" for every candidate; worth a look.)
- No .unslop-anything/chart.md exists, so brand decisions are inferred.
```
