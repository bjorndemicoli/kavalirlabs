const videoIds = new Map([
  ['/videos/ai-receptionist-demo.mp4', 'ai_receptionist'],
  ['/videos/administrative-automation-demo.mp4', 'administrative_automation'],
  ['/videos/customer-lifecycle-automation-demo.mp4', 'customer_lifecycle'],
  ['/videos/sales-lead-automation-demo.mp4', 'sales_lead_automation'],
]);

type Reporter = (event: 'video_start' | 'video_progress' | 'video_complete', id: string, percent: number | null) => void;
type Range = { start: number; end: number };
const milestones = [25, 50, 75];

function addRange(ranges: Range[], start: number, end: number) {
  let index = 0;
  while (index < ranges.length && ranges[index].end < start) index++;
  while (index < ranges.length && ranges[index].start <= end) {
    const previous = ranges.splice(index, 1)[0];
    start = Math.min(start, previous.start);
    end = Math.max(end, previous.end);
  }
  ranges.splice(index, 0, { start, end });
}

function watch(video: HTMLVideoElement, id: string, signal: AbortSignal, report: Reporter) {
  const ranges: Range[] = [];
  let nextMilestone = 0;
  let started = false;
  let completed = false;
  let previousTime: number | undefined = video.paused || video.seeking ? undefined : video.currentTime;

  function sample() {
    if (previousTime === undefined || video.seeking) return;
    const from = previousTime;
    const to = video.currentTime;
    previousTime = to;
    if (to <= from) return;

    // Credit only the part of this continuous playback interval that the browser
    // confirms was played. Checking from the last position excludes pre-consent
    // playback and prevents a jump in the progress bar from earning credit.
    const played = video.played;
    for (let i = 0; i < played.length; i++) {
      const start = Math.max(from, played.start(i));
      const end = Math.min(to, played.end(i));
      if (end > start) addRange(ranges, start, end);
    }
    if (!ranges.length) return;

    if (!started) {
      started = true;
      report('video_start', id, null);
    }
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;
    const watched = ranges.reduce((sum, range) => sum + range.end - range.start, 0);
    const percent = 100 * watched / video.duration;
    while (nextMilestone < milestones.length && percent >= milestones[nextMilestone]) {
      report('video_progress', id, milestones[nextMilestone++]);
    }
  }

  function resume() {
    previousTime = video.paused || video.seeking ? undefined : video.currentTime;
  }

  video.addEventListener('playing', resume, { signal });
  video.addEventListener('seeked', resume, { signal });
  video.addEventListener('seeking', () => { previousTime = undefined; }, { signal });
  video.addEventListener('timeupdate', sample, { signal });
  video.addEventListener('pause', () => {
    sample();
    previousTime = undefined;
  }, { signal });
  video.addEventListener('ended', () => {
    sample();
    // Seeking to the last frame does not by itself count as completion.
    if (!completed && ranges.length && ranges[ranges.length - 1].end >= video.duration - 0.1) {
      completed = true;
      report('video_complete', id, null);
    }
    previousTime = undefined;
  }, { signal });
}

export function trackVideoPlayback(signal: AbortSignal, report: Reporter) {
  for (const video of document.querySelectorAll('video[src]')) {
    const id = videoIds.get(video.getAttribute('src') ?? '');
    if (id) watch(video as HTMLVideoElement, id, signal, report);
  }
}
