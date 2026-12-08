// Funniest CAPTCHA One-Liner — u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
// Writes the single funniest line a CAPTCHA challenge could say to a human
// proving they are not a robot, to /output/entry.txt.
//
// The line: a smug CAPTCHA bouncer, fake-polite, holding a tiny bit of
// power over a busy human — and the sting is that after 4,000 humans,
// this one is the first it *almost* believed. The doubt lands on the human,
// not on the robots, which is what makes it a CAPTCHA line and not a robot joke.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've verified 4,000 humans today — you're the first one I almost believed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
