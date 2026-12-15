# Needs human

## Route baseline — 2026-11-25

Two attempts failed before a valid baseline could be captured. The first stopped with:

```text
browserContext.newPage: Protocol error (Target.createTarget): Failed to open a new tab
```

The dev server on port 3366 stopped listening. The retry reported:

```text
routes 181 × brands 2 = 362 captures · failed 362 · page errors 0
FAILED captures (not compared):
default /: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3366/
```

The baseline directory contains incomplete captures and must not be used as a pixel gate. Restore a healthy server and resolve the capture failure before restarting step 0; no routes have been classified as unstable.
