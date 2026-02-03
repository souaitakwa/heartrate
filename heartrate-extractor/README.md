# HeartRate Extractor

TypeScript function that extracts numeric HeartRate values from log strings.

## How to Run

### Option 1: Simple Script
```bash
npm install
npm test
```

### Option 2: Full-Stack App (with UI)
```bash
npm install
npm start
```
Then open http://localhost:4200 in your browser.

## Example

**Input:**
```
LOG_01: HeartRate=72bpm; STATUS=OK | LOG_02: HeartRate= 85 ; STATUS=WARN | LOG_03: HeartRate=error; STATUS=FAIL
```

**Output:**
```
[72, 85]
```

## Solution

The `extractHeartRates` function uses regex to parse numeric values after `HeartRate=`, ignoring non-numeric entries like "error".

```typescript
function extractHeartRates(logString: string): number[] {
  const regex = /HeartRate\s*=\s*(\d+)/g;
  const heartRates: number[] = [];
  let match;

  while ((match = regex.exec(logString)) !== null) {
    heartRates.push(parseInt(match[1], 10));
  }

  return heartRates;
}
```
