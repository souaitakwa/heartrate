/**
 * Extracts HeartRate values as numbers from a log string.
 * Ignores non-numeric values like "error".
 */
function extractHeartRates(logString: string): number[] {
  const regex = /HeartRate\s*=\s*(\d+)/g;
  const heartRates: number[] = [];
  let match;

  while ((match = regex.exec(logString)) !== null) {
    heartRates.push(parseInt(match[1], 10));
  }

  return heartRates;
}

// Test
const input = "LOG_01: HeartRate=72bpm; STATUS=OK | LOG_02: HeartRate= 85 ; STATUS=WARN | LOG_03: HeartRate=error; STATUS=FAIL";
const output = extractHeartRates(input);

console.log("Input:", input);
console.log("Output:", output);
console.log("Expected: [72, 85]");
console.log("Test passed:", JSON.stringify(output) === JSON.stringify([72, 85]));
