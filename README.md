# TCHBAE — This Could Have Been An Email

A Chrome extension that calculates the real cost of meetings. Add attendees, set their hourly/daily rates, pick the meeting duration, and see how much that standup just burned — plus what you could have bought instead.

## Features

- Add attendees with hourly or daily rates
- Quick-duration pills (15m / 30m / 45m / 60m) or custom minutes
- Live cost calculation with closest equivalents in consumer, absurd, and subscription categories
- One-click "Copy as Invoice" for passive-aggressive Slack posting

## Install (unpacked)

1. Go to `chrome://extensions`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked**
4. Select the `this-could-have-been-an-email/` folder

## Files

| File | Purpose |
|---|---|
| `manifest.json` | MV3 manifest — `storage` permission, popup action |
| `popup.html` | Extension popup UI |
| `popup.js` | All logic — state, calculation, invoice generation |
| `popup.css` | Dark-themed modern styling |
| `equivalents.js` | 90+ fun comparison items across 4 categories |
| `icon.png` | 128×128 extension icon |

## License

MIT

## Credits

Built as therapy for meeting fatigue.
