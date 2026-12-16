# Page visit counter

The main menu displays a shared page visit counter provided by [Hits](https://github.com/silentsoft/hits). It starts collecting visits when this feature is deployed; earlier visits cannot be recovered.

- Both published HTML entry points use the same badge URL and total.
- A badge load records a hit. This is not a count of unique people, concurrent players, or games started. Browser caching, blockers, bots, and provider availability can affect the total.
- Switching language or returning to the menu does not reload the badge.
- Requests are enabled only on `https://hoaipahm.github.io/doomdayss/`. Local previews and offline files do not contact the provider.
- A failed request displays an unavailable message without blocking the game. No automatic retries inflate the counter.
- The badge is hidden outside the main menu. Its image uses a no-referrer policy.
- The total is public and depends on the external service. No API key or account is embedded in the game.

Provider details: [usage](https://github.com/silentsoft/hits#readme), [privacy policy](https://hits.sh/privacy/).
