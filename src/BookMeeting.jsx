import { BOOKING_URL } from './config';

const isConfigured = BOOKING_URL.startsWith('https://');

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
        <div className="max-w-2xl mx-auto text-center">
            <p className="text-gray-600 mb-6">
                Pick a time that works for you — a Google Meet link is added to the invite automatically.
            </p>
            <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                </svg>
                Schedule a Google Meet
            </a>
            <p className="text-sm text-gray-500 mt-4">
                Opens my Google Calendar booking page — 15 minute slots.
            </p>
        </div>
    );
};
