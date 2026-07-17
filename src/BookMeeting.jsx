import { BOOKING_URL } from './config';

const isConfigured = BOOKING_URL.startsWith('https://');

// Google Calendar booking pages need gv=true to render inside an iframe;
// Calendly and Cal.com links embed as-is
const embedUrl = BOOKING_URL.includes('calendar.google.com')
    ? `${BOOKING_URL}${BOOKING_URL.includes('?') ? '&' : '?'}gv=true`
    : BOOKING_URL;

export const BookMeeting = () => {
    if (!isConfigured) {
        return (
            <div className="max-w-2xl mx-auto text-center bg-gray-50 border border-gray-200 rounded-lg p-8">
                <p className="text-gray-700">
                    Booking is being set up. In the meantime, reach out on{' '}
                    <a
                        href="https://www.linkedin.com/in/iamumairnawaz"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-gray-900 underline hover:text-gray-600 transition-colors"
                    >
                        LinkedIn
                    </a>
                    .
                </p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <p className="text-center text-gray-600 mb-6">
                Pick a time that works for you — a Google Meet link is added to the invite automatically.
            </p>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <iframe
                    src={embedUrl}
                    title="Book a meeting with Umair Nawaz"
                    className="w-full"
                    style={{ height: '700px', border: 0 }}
                />
            </div>
            <p className="text-center text-sm text-gray-500 mt-4">
                Calendar not loading?{' '}
                <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-gray-700 underline hover:text-gray-900 transition-colors"
                >
                    Open the booking page in a new tab
                </a>
                .
            </p>
        </div>
    );
};
