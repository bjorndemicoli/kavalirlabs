import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const sourceDir = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.VIDEO_OUTPUT ?? join(sourceDir, "../exports"));
const ffmpeg = process.env.FFMPEG_PATH ?? "ffmpeg";
const cwebp = process.env.CWEBP_PATH ?? "cwebp";
const stills = process.argv.includes("--stills");
const fps = 30;
const stem = "kavalir-labs-customer-lifecycle-automation";
const playwright = process.env.PLAYWRIGHT_PATH
  ? pathToFileURL(resolve(process.env.PLAYWRIGHT_PATH)).href
  : "playwright";
const { chromium } = await import(playwright);

function run(program, args, stdio = ["ignore", "inherit", "inherit"]) {
  const child = spawn(program, args, { stdio });
  const result = new Promise((resolve, reject) => {
    child.on("error", reject);
    child.on("close", (code, signal) => {
      if (code === 0) resolve();
      else reject(new Error(`${program} exited with ${code ?? signal}`));
    });
  });
  result.catch(() => {});
  return { child, result };
}

function videoArgs(crf, scale, maxRate) {
  return [
    "-vf", `scale=${scale}:out_color_matrix=bt709,format=yuv420p`,
    "-c:v", "libx264", "-preset", "medium", "-tune", "animation", "-crf", String(crf),
    ...(maxRate ? ["-maxrate", maxRate, "-bufsize", maxRate] : []),
    "-profile:v", "high", "-g", "60",
    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-movflags", "+faststart",
  ];
}

const temp = await mkdtemp(join(tmpdir(), "kavalir-lifecycle-"));
let browser;
try {
  await mkdir(outputDir, { recursive: true });
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    headless: true,
    args: ["--host-resolver-rules=MAP * ~NOTFOUND"],
  });
  const context = await browser.newContext({
    offline: true,
    viewport: { width: 540, height: 960 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => console.error(error));
  await page.goto(`${pathToFileURL(join(sourceDir, "index.html")).href}?render`);
  const duration = await page.evaluate(async () => {
    await Promise.all([
      document.fonts.load("700 43px Space Grotesk"),
      document.fonts.load("700 18px Inter"),
    ]);
    await document.fonts.ready;
    return window.video.duration;
  });
  const cdp = await context.newCDPSession(page);
  async function capture() {
    const { data } = await cdp.send("Page.captureScreenshot", {
      format: "png",
      optimizeForSpeed: true,
    });
    return Buffer.from(data, "base64");
  }

  if (stills) {
    const checks = [
      ["01-signup", .68], ["02-submitted", 2.28], ["03-onboarding", 4.1],
      ["04-reward-eligible", 5.89], ["05-onboarded", 10.2], ["06-inactivity", 13.8],
      ["07-reengagement", 16.85], ["08-reminder", 22.4], ["09-payment", 25.0],
      ["10-renewed", 28.0], ["11-closing", 32.0],
    ];
    for (const [name, time] of checks) {
      await page.evaluate((seconds) => window.video.seek(seconds), time);
      await writeFile(join(outputDir, `${name}.png`), await capture());
    }
  } else {
    const master = join(outputDir, `${stem}-master.mp4`);
    const score = join(temp, "score.wav");
    const poster = join(temp, "poster.png");
    const audio = run("python3", [join(sourceDir, "score.py"), score, String(duration)]);
    await audio.result;
    const encoder = run(ffmpeg, [
      "-hide_banner", "-loglevel", "warning", "-y",
      "-f", "image2pipe", "-framerate", String(fps), "-c:v", "png", "-i", "-",
      "-i", score, ...videoArgs(14, "1080:1920"), "-c:a", "aac", "-b:a", "192k",
      "-metadata", "title=Kavalir Labs – Customer Lifecycle Automation",
      master,
    ], ["pipe", "inherit", "inherit"]);

    try {
      let picture;
      const totalFrames = Math.round(duration * fps);
      for (let frame = 0; frame < totalFrames; frame++) {
        const changed = await page.evaluate((seconds) => window.video.seek(seconds), frame / fps);
        if (changed || !picture) picture = await capture();
        if (!encoder.child.stdin.write(picture)) await once(encoder.child.stdin, "drain");
        if (frame % (fps * 5) === 0) console.log(`Rendered ${frame / fps}s / ${duration}s`);
      }
      encoder.child.stdin.end();
      await encoder.result;
    } catch (error) {
      encoder.child.stdin.destroy();
      encoder.child.kill();
      throw error;
    }

    const derivatives = [
      run(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-i", master,
        ...videoArgs(18, "1080:1920", "6M"), "-c:a", "aac", "-b:a", "160k", "-t", String(duration),
        join(outputDir, `${stem}-social.mp4`)]),
      run(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-i", master,
        ...videoArgs(23, "720:1280", "1.25M"), "-c:a", "aac", "-b:a", "96k", "-t", String(duration),
        join(outputDir, `${stem}-web.mp4`)]),
    ];

    await page.evaluate(() => window.video.poster());
    await writeFile(poster, await capture());
    derivatives.push(run(cwebp, ["-quiet", "-resize", "720", "1280", "-q", "86", "-m", "6", "-sharp_yuv", poster,
      "-o", join(outputDir, `${stem}-poster.webp`)]));
    await Promise.all(derivatives.map(({ result }) => result));
  }
} finally {
  await browser?.close();
  await rm(temp, { force: true, recursive: true });
}
