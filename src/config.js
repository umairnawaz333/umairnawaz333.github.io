// Booking page for the "Book a Meeting" section — Google Calendar appointment schedule.
// Must be the /calendar/appointments/schedules/<id> form: BookMeeting appends ?gv=true to it,
// and only that combination is iframe-embeddable. The short calendar.app.google/<id> link and
// its /appointments/schedules/<id> redirect target both send X-Frame-Options: SAMEORIGIN.
// Set the schedule's conferencing to Google Meet so every booking gets a Meet link automatically.

export const BOOKING_URL =
    'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0Isov3_suckOg9gcmBB8qFJDbUUkynauNR3bBdHLHOEV_Fq5nV5RiSsglSP2glptscvT2H3gp8';
