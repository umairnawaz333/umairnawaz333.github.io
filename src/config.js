// Booking page for the "Book a Meeting" section — Google Calendar appointment schedule.
// Use the short calendar.app.google/<id> link: it is registered as an Android App Link /
// iOS Universal Link, so tapping it on mobile opens the Google Calendar app when installed
// and falls back to the browser otherwise. The long calendar.google.com/... form does not
// deep-link into the app.
// Set the schedule's conferencing to Google Meet so every booking gets a Meet link automatically.

export const BOOKING_URL = 'https://calendar.app.google/Av5Hp1hqCeh4TrxA7';

// Resume PDF, generated from resume/resume.md by `npm run resume` into public/.
// Edit the markdown, re-run that script, then deploy — never hand-edit the PDF.
export const RESUME_URL = '/Muhammad-Umair-Nawaz-Resume.pdf';
