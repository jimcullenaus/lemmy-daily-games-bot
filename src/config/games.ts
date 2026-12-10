export interface GameConfig {
    name: string;
    url: string;
    titlePrefix: string;
    screenshotSelector: string;
    screenshotActions: ScreenshotAction[];
    startDate: string; // ISO date for day numbering
    cronExpression?: string; // Optional per-game schedule (defaults to global CRON_EXPRESSION)
}

export interface ScreenshotAction {
    type: 'click' | 'wait' | 'hide' | 'dismissPopups';
    selector?: string;
    text?: string;
    duration?: number;
    required?: boolean;
}

export const GAMES: GameConfig[] = [
    {
        name: 'Connections',
        url: 'https://www.nytimes.com/games/connections',
        titlePrefix: 'Connections',
        screenshotSelector: '#default-choices',
        startDate: '2023-06-12',
        screenshotActions: [
            { type: 'click', selector: "//*[@id='fides-banner-container']//button[.//text()[contains(., 'Reject all')]]", required: false },
            { type: 'click', selector: '.purr-blocker-card__button', required: false },
            { type: 'click', text: 'Play', required: true },
            { type: 'wait', duration: 2000 },
            { type: 'click', selector: '.xwd__modal--close', required: false },
            { type: 'click', selector: "//*[contains(@class, 'Tooltip-module_close')]//button", required: false },
            { type: 'click', selector: "//button[contains(@class, 'Popover-module_popover__close')]", required: false },
            { type: 'wait', duration: 200 },
            { type: 'click', selector: "//*[@role='button']", required: false },
            { type: 'wait', duration: 200 },
            { type: 'click', selector: "//*[@role='button']", required: false },
            { type: 'wait', duration: 500 },
            // Catch-all for any popups added since the selectors above were written
            { type: 'dismissPopups' }
        ],
        cronExpression: '0 0 14 * * *'
    },
    {
        name: 'Circuits',
        url: 'https://www.puzzmo.com/play/circuits',
        titlePrefix: 'Circuits',
        screenshotSelector: '.circuits', // This element is inside an iframe with id 'game-iframe'
        startDate: '2023-10-16', // Start date calculated so Oct 13, 2025 = day 729
        cronExpression: '0 4 16 * * *',
        screenshotActions: [
            { type: 'wait', duration: 5000 } // Wait 5 seconds for page and iframe to load
        ]
    },
    {
        name: 'Crossherd',
        url: 'https://crossherd.clevergoat.com/',
        titlePrefix: 'Crossherd',
        screenshotSelector: 'app-game',
        startDate: '2025-03-09', // Start date calculated so Oct 14, 2025 = day 220
        screenshotActions: [
            { type: 'click', selector: '#toggleDarkMode', required: false },
            { type: 'wait', duration: 500 },
            { type: 'click', text: 'Start', required: true },
            { type: 'wait', duration: 1000 }
        ],
        cronExpression: '0 4 15 * * *'
    },
    {
        name: 'TimeTurtle',
        url: 'https://timeturtle.org/?ref=dailygamebot#home', // #home opens the start screen; a first visit would otherwise jump into stop 1
        titlePrefix: 'TimeTurtle',
        screenshotSelector: '#startScreen .hero', // Start screen card: today's puzzle number, no answers shown
        startDate: '2026-11-04', // TimeTurtle #1 was Nov 4, 2026
        screenshotActions: [
            { type: 'wait', duration: 1000 }, // Let the puzzle number and date fill in
            { type: 'hide', selector: 'header.topbar, #toast' } // The sticky top bar would cover the top of the card
        ],
        cronExpression: '0 0 16 * * *' // 06:00 UTC: 10 pm US Pacific (midnight in summer); the game turns over at each player's local midnight
    },
    {
        name: 'Matinee',
        url: 'https://matineegame.com/?from=dailygamebot',
        titlePrefix: 'Matinee',
        screenshotSelector: 'section.yg', // Start screen: today's number and date, the six genres on the bill, no titles or years
        startDate: '2026-11-21', // Matinee #1 was Nov 21, 2026
        screenshotActions: [
            { type: 'wait', duration: 1500 } // Let today's films load so the card shows the genres instead of "Loading today's films"
        ],
        cronExpression: '0 30 16 * * *' // 06:30 UTC: 10:30 pm US Pacific, half an hour after TimeTurtle; the day turns over at each player's local midnight
    }
];
