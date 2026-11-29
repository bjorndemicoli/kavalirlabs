(() => {
  const duration = 34;
  const sequence = [
    ["signup", 0],
    ["onboarding", 3],
    ["inactivity", 13],
    ["renewal", 20],
    ["closing", 30],
  ];
  const marketingConsentCheckedAt = 1.32;
  const confirmedPayment = 4.73;
  const renewed = 5.52;
  const receiptSent = 6.51;
  const icons = {
    person: '<circle cx="12" cy="8" r="3.2"/><path d="M5 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    bolt: '<path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z"/>',
    check: '<path d="m5 12 4 4 10-10"/>',
    gift: '<rect x="5" y="10" width="14" height="10" rx="1"/><path d="M4 10V7h16v3M12 7v13m0-13c-5 0-5-5-2-4 1 .2 1.8 1.6 2 4Zm0 0c5 0 5-5 2-4-1 .2-1.8 1.6-2 4Z"/>',
    newsletter: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9h8m-8 3h8m-8 3h5"/>',
    activity: '<path d="M3 18h18M4 14l5-5 4 3 6-7m0 0v4m0-4h-4"/>',
    calendar: '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10h16M8 4v4m8-4v4m-7 7h6"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M7 15h4"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6m-6 4h6m-6 4h3"/>',
    cursor: '<path fill="white" d="M5 3v16l4-4 3 6 2.5-1.2-3-6.2H18L5 3Z"/>',
  };
  const glyph = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
  const byId = (name) => document.getElementById(name);
  const clamp = (position) => Math.max(0, Math.min(1, position));
  const ease = (position) => position * position * (3 - 2 * position);
  const change = (time, start, length) => ease(clamp((time - start) / length));
  function setText(element, value) {
    if (element.textContent !== value) element.textContent = value;
  }
  function setStyle(element, property, value) {
    if (element.style[property] !== value) element.style[property] = value;
  }
  function reveal(element, time, start, length = .36) {
    const progress = change(time, start, length);
    setStyle(element, "opacity", progress.toFixed(4));
    setStyle(element, "transform", progress === 1 ? "none" : `translateY(${((1 - progress) * 7).toFixed(2)}px)`);
  }
  function pill(name, label, tone = "quiet") {
    const element = byId(name);
    if (element.dataset.label === label && element.dataset.tone === tone) return;
    element.dataset.label = label;
    element.dataset.tone = tone;
    element.className = `pill ${tone}`;
    element.innerHTML = tone === "good" ? `${glyph("check")}${label}` : label;
  }
  document.querySelectorAll("[data-icon]").forEach((element) => {
    element.innerHTML = glyph(element.dataset.icon);
  });

  function signup(time) {
    const sent = time >= 1.48;
    const tap = change(time, 1.30, .12) * (1 - change(time, 1.46, .12));
    const button = byId("submit");
    if (button.dataset.sent !== String(sent)) {
      button.dataset.sent = String(sent);
      button.classList.toggle("submitted", sent);
      button.innerHTML = sent ? `${glyph("check")}Signed up` : "Sign up";
    }
    setStyle(button, "transform", tap ? `scale(${(1 - .017 * tap).toFixed(4)})` : "none");
    const cursor = byId("signup-cursor");
    const approach = change(time, .65, .78);
    const visible = change(time, .65, .21) * (1 - change(time, 1.48, .19));
    setStyle(cursor, "opacity", visible.toFixed(4));
    setStyle(cursor, "transform", `translate(${(22 - 68 * approach).toFixed(2)}px,${(14 - 14 * approach).toFixed(2)}px)`);
  }

  function onboarding(time) {
    const customerCreated = time >= 2.22;
    const welcomeSent = time >= 2.63;
    const eligible = time >= 2.32;
    const credited = time >= 3.50;
    const rewardNotified = time >= 4.68;
    const consentChecked = time >= 2.32;
    const newsletterScheduled = time >= 4.68;

    setText(byId("crm-copy"), customerCreated ? "Sarah Morgan · Customer record" : "Creating customer record");
    pill("crm-status", customerCreated ? "Created" : "Creating", customerCreated ? "good" : "quiet");
    pill("welcome-status", welcomeSent ? "Sent" : "Sending", welcomeSent ? "good" : "quiet");
    setText(byId("reward-copy"), rewardNotified ? "One-time credit · Reward email sent"
      : credited ? "One-time welcome credit"
      : eligible ? "No previous welcome credit" : "Checking bonus eligibility");
    pill("reward-status", credited ? "+€10" : eligible ? "Eligible" : "Checking",
      credited ? "credit" : eligible ? "good" : "quiet");
    setText(byId("marketing-copy"), newsletterScheduled ? "Added with marketing consent"
      : consentChecked ? "Consent confirmed" : "Checking marketing consent");
    pill("marketing-status", newsletterScheduled ? "Scheduled" : consentChecked ? "Adding" : "Checking",
      newsletterScheduled ? "good" : "quiet");
  }

  function inactivity(time) {
    const consent = time >= marketingConsentCheckedAt;
    const sent = time >= 2.72;
    pill("inactivity-consent", consent ? "Confirmed" : "Checking", consent ? "good" : "quiet");
    pill("reengagement-status", sent ? "Sent" : "Draft", sent ? "good" : "quiet");
  }

  function renewal(time) {
    const reminderSent = time >= 1.57;
    const paymentConfirmed = time >= confirmedPayment;
    const planRenewed = time >= renewed;
    const emailed = time >= receiptSent;
    const paymentHeight = 99 * change(time, 3.12, .46) + 76 * change(time, 5.44, .45);
    setStyle(byId("payment-flow"), "maxHeight", `${paymentHeight.toFixed(2)}px`);
    pill("reminder-status", reminderSent ? "Sent" : "Queued", reminderSent ? "good" : "quiet");
    pill("payment-status", paymentConfirmed ? "Confirmed" : "Awaiting", paymentConfirmed ? "good" : "quiet");
    pill("renewal-status", planRenewed ? "Renewed" : "Upcoming renewal", planRenewed ? "good" : "caution");
    pill("receipt-status", emailed ? "Emailed" : "Sending", emailed ? "good" : "quiet");
  }

  function closing(time) {
    const group = byId("system-overview");
    const zoom = change(time, 0, .75);
    setStyle(group, "opacity", change(time, -.07, .40).toFixed(4));
    setStyle(group, "transform", zoom === 1 ? "none" : `scale(${(1.06 - .06 * zoom).toFixed(5)})`);
  }

  const scenes = sequence.map(([name, start]) => {
    const element = byId(name);
    return {
      name, start, element, headline: name === "closing" ? null : element.querySelector("h1"),
      reveals: [...element.querySelectorAll("[data-in]")],
    };
  });
  const renderDetails = { signup, onboarding, inactivity, renewal, closing };
  let active;
  function renderAt(seconds) {
    const time = Math.max(0, Math.min(seconds, duration));
    const index = scenes.findLastIndex((scene) => time >= scene.start);
    const scene = scenes[index];
    const local = time - scene.start;
    const end = scenes[index + 1]?.start ?? duration;
    if (active !== scene) {
      scenes.forEach(({ element }) => { element.hidden = element !== scene.element; });
      byId("domain").hidden = index === 0 || index === scenes.length - 1;
      active = scene;
    }
    const opacity = end === duration ? 1 : change(end - time, 0, .19);
    setStyle(scene.element, "opacity", opacity.toFixed(4));
    if (scene.headline) reveal(scene.headline, local, index === 0 ? -.35 : -.12, .34);
    scene.reveals.forEach((element) => reveal(element, local, Number(element.dataset.in)));
    renderDetails[scene.name](local);
  }

  const observer = new MutationObserver(() => {});
  observer.observe(byId("stage"), { subtree: true, attributes: true, characterData: true, childList: true });
  window.video = {
    duration,
    seek(seconds) {
      observer.takeRecords();
      renderAt(seconds);
      return observer.takeRecords().length > 0;
    },
    poster() {
      scenes.forEach(({ element }) => { element.hidden = true; });
      byId("domain").hidden = true;
      const poster = document.createElement("section");
      poster.className = "poster";
      const steps = [["person", "Customer signup"], ["activity", "Customer inactivity"], ["card", "Subscription renewal"]];
      poster.innerHTML = `<h1>Customer Lifecycle<br><em>Automation</em></h1>
        <div class="panel poster-icons">${steps.map(([name, label]) => `<div class="poster-step">
          <span class="app-icon" data-icon="${name}">${glyph(name)}</span>${label}</div>`).join("")}</div>
        <p class="poster-tagline">From signup to renewal.</p>
        <p class="closing-domain">kavalirlabs.com</p>`;
      byId("stage").append(poster);
    },
  };
  renderAt(0);

  if (!new URLSearchParams(location.search).has("render")) {
    document.body.classList.add("preview-mode");
    byId("controls").hidden = false;
    byId("seek").max = duration;
    let playback = 0;
    let startedAt = null;
    function updatePreview(time) {
      renderAt(time);
      byId("seek").value = time;
      setText(byId("time"), `${time.toFixed(1)} / ${duration}s`);
      playback = time;
    }
    function fitPreview() {
      const scale = Math.min(innerWidth / 540, (innerHeight - 51) / 960);
      byId("stage").style.transform = `translate(-50%, -50%) scale(${scale})`;
    }
    function animate(timestamp) {
      if (startedAt === null) return;
      updatePreview(Math.min(duration, (timestamp - startedAt) / 1000));
      if (playback < duration) requestAnimationFrame(animate);
      else {
        startedAt = null;
        setText(byId("play"), "Play");
      }
    }
    byId("play").addEventListener("click", () => {
      if (startedAt !== null) {
        startedAt = null;
        setText(byId("play"), "Play");
        return;
      }
      if (playback >= duration) updatePreview(0);
      startedAt = performance.now() - playback * 1000;
      setText(byId("play"), "Pause");
      requestAnimationFrame(animate);
    });
    byId("seek").addEventListener("input", (event) => {
      updatePreview(Number(event.target.value));
      if (startedAt !== null) startedAt = performance.now() - playback * 1000;
    });
    addEventListener("resize", fitPreview);
    fitPreview();
    updatePreview(0);
  }
})();
