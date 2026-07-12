/**
 * scripts/generate_audio.js
 * ---------------------------------------------------------------------
 * Pre-generates one narration MP3 per story per language (fr/ar/en) using
 * Google Cloud Text-to-Speech, and saves them to
 * apps/web-prototype/public/audio/{lang}/{story-id}.mp3 — where the app
 * (see SpeakBtn in NourApp.jsx) already knows to look for them.
 *
 * WHY PRE-GENERATE instead of calling the API live from the app:
 *   - Free-tier quotas (1M characters/month on Google Cloud) are plenty
 *     for a ONE-TIME batch job over ~100K characters of story text, but
 *     would run out fast if every child's tap triggered a live API call.
 *   - You can listen to each file before shipping and regenerate only the
 *     ones that don't sound right — real quality control, not a gamble.
 *
 * PREREQUISITES:
 *   1. Enable the "Cloud Text-to-Speech API" in a Google Cloud project
 *      (console.cloud.google.com -> APIs & Services -> Library).
 *   2. Create an API key (APIs & Services -> Credentials -> Create
 *      Credentials -> API key). Free tier: 1,000,000 characters/month for
 *      WaveNet/Neural2 voices, forever — no charge if you stay under that.
 *   3. Set it as an environment variable before running this script:
 *        Windows (PowerShell):  $env:GOOGLE_TTS_API_KEY = "your-key-here"
 *        macOS/Linux:           export GOOGLE_TTS_API_KEY="your-key-here"
 *   4. npm install node-fetch --prefix scripts   (only needed on Node <18)
 *
 * USAGE:
 *   node scripts/generate_audio.js            -> generates every story, every language
 *   node scripts/generate_audio.js hist-01     -> regenerate a single story only
 *
 * CHOOSING VOICES:
 *   Preview candidate voices for free before committing to one:
 *   https://cloud.google.com/text-to-speech/docs/voices  (samples per voice)
 *   or query live: https://texttospeech.googleapis.com/v1/voices?key=YOUR_KEY&languageCode=fr-FR
 *   Then edit VOICE_MAP below — swap "female"/"male" or try other Neural2
 *   voice names until one sounds like the warm, soft storyteller you want.
 */

const fs = require("fs");
const path = require("path");

const API_KEY = process.env.GOOGLE_TTS_API_KEY;
if (!API_KEY) {
  console.error("❌ Missing GOOGLE_TTS_API_KEY environment variable. See the instructions at the top of this file.");
  process.exit(1);
}

// Edit these once you've previewed voices and picked your favorites.
// languageCode must match the voice's own locale for best pronunciation.
const VOICE_MAP = {
  fr: { languageCode: "fr-FR", name: "fr-FR-Neural2-A", gender: "female" }, // warm female
  ar: { languageCode: "ar-XA", name: "ar-XA-Wavenet-A", gender: "female" }, // Arabic (standard); ar-DZ not yet available on this API
  en: { languageCode: "en-US", name: "en-US-Neural2-F", gender: "female" }, // warm, soft
};

const STORIES_FILE = path.join(__dirname, "..", "stories", "stories.json");
const OUT_DIR = path.join(__dirname, "..", "apps", "web-prototype", "public", "audio");

async function synthesize(text, voice) {
  const res = await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      input: { text },
      voice: { languageCode: voice.languageCode, name: voice.name },
      // rate slightly slower + gentle pitch: closer to a warm bedtime-story
      // read than a brisk assistant voice. Tune to taste.
      audioConfig: { audioEncoding: "MP3", speakingRate: 0.92, pitch: 1.0 },
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`TTS API error ${res.status}: ${errText}`);
  }
  const data = await res.json();
  return Buffer.from(data.audioContent, "base64");
}

(async () => {
  const stories = JSON.parse(fs.readFileSync(STORIES_FILE, "utf-8"));
  const onlyId = process.argv[2];
  const targets = onlyId ? stories.filter((s) => s.id === onlyId) : stories;

  if (targets.length === 0) {
    console.error(`No story found with id "${onlyId}".`);
    process.exit(1);
  }

  let totalChars = 0;
  for (const lang of Object.keys(VOICE_MAP)) {
    const dir = path.join(OUT_DIR, lang);
    fs.mkdirSync(dir, { recursive: true });
    for (const s of targets) {
      const text = s.text[lang];
      totalChars += text.length;
      process.stdout.write(`  ${lang}/${s.id}.mp3 ... `);
      try {
        const audio = await synthesize(text, VOICE_MAP[lang]);
        fs.writeFileSync(path.join(dir, `${s.id}.mp3`), audio);
        console.log("done");
      } catch (err) {
        console.log("FAILED");
        console.error(`    ${err.message}`);
      }
    }
  }

  console.log(`\n✅ Finished. Approx. ${totalChars} characters synthesized this run.`);
  console.log(`   (Google Cloud free tier: 1,000,000 characters/month for WaveNet/Neural2 voices.)`);
})();
