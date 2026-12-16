import { controls, explain } from "./practice.js";
import { challengeNumber, dateFor, dayLabel, displayAnswer, lessonFor, recentDays, topicIcons } from "./data.js";
import { icon, ring } from "./ui.js";
import { dashboard, progress } from "./course.js";

function pageHead(title, subtitle, date) {
  return `<div class="page-head"><div><h1 tabindex="-1">${title}</h1><p>${subtitle}</p></div>
    <div class="date-chip">${icon("calendar")}<time datetime="${dateFor(date).toISOString().slice(0, 10)}">${dayLabel(date, {weekday: "short", month: "short", day: "numeric"})}</time></div></div>`;
}
function savedDays(state, today) {
  return Object.keys(state).map(Number).filter(day => Number.isSafeInteger(day) && day >= 0 && day <= today && state[day]?.saved).sort((a, b) => b - a);
}
function skillHref(day, today) { return day === today ? "#skills" : `#skill/${day}`; }
function lessonStatus(entry) { return entry?.done ? "Completed" : entry?.play ? "In progress" : "Ready to try"; }
function badge(lesson) {
  const name = topicIcons[lesson.topic];
  return `<span class="tile-icon tone-${name}">${icon(name)}</span>`;
}
function homePage(today, state) {
  const lesson = lessonFor(today);
  const recent = recentDays(today);
  const activity=progress(state).activity;
  const completed = recent.filter(day => activity.get(day)?.some(v=>v.done)).length;
  const stats = dashboard(today,state);
  const action = state[today]?.done ? "Review skill" : state[today]?.play ? "Continue skill" : "Start skill";
  const rows = recent.slice(0, 3).map(day => {
    const item = lessonFor(day);
    return `<a class="recent-row" href="${skillHref(day, today)}">${badge(item)}
      <span class="row-copy"><b>${item.title}</b><small>${item.topic}</small></span>
      <span class="row-date">${day === today ? "Today" : dayLabel(day, {month: "short", day: "numeric"})}</span></a>`;
  }).join("");
  return `${pageHead("One finance skill a day.", "Learn the fundamentals of finance with a short lesson and a daily challenge.", today)}
    <div class="stats-row">
      <section class="panel feature">
        <div class="feature-copy"><div class="card-kicker"><span class="live-dot"></span>Today’s skill <span class="edition">#${challengeNumber(today)}</span></div>
          <h2>${lesson.title}</h2><div class="feature-actions"><a class="btn primary" href="#skills">${icon("play")}${action}</a><span class="feature-topic">${lesson.topic}</span></div></div>
        <img class="feature-art" src="./assets/workbook.svg" alt="" width="265" height="218">
      </section>
      <section class="panel metric week"><div class="metric-head"><h2>Weekly practice</h2><span class="metric-symbol">${icon("ring")}</span></div>
        <div class="week-body">${ring(completed, 7, `${completed} of the last seven days completed`)}<div class="week-text"><b>Days<br>completed</b><small>Last 7 days</small></div></div>
      </section>
      <section class="panel metric saves"><div class="metric-head"><h2>Practice streak</h2><span class="metric-symbol">${icon("spark")}</span></div>
        <div class="saved-body"><div><span class="metric-number">${stats.streak}</span><p>${stats.streak===1?'day':'days'} in a row</p></div>
        <span class="note">Best · ${stats.best}</span></div>
      </section>
    </div>
    <div class="dashboard">${stats.heat}${stats.radar}</div>
    <div class="dashboard"><section class="panel block how"><div class="panel-head"><h2>How it works</h2><a href="#tree" class="small-link">Explore skill tree ↗</a></div>
    <div class="steps"><div>${icon('skill')}<h3>Learn</h3><p>Read a short lesson. Tap an underlined term for its definition.</p></div><div>${icon('target')}<h3>Apply</h3><p>Work through a scenario. Open a hint if you get stuck.</p></div><div>${icon('steps')}<h3>Improve</h3><p>Review the solution and unlock new skills at your own pace.</p></div></div>
    <p class="next-day">Next daily challenge in <b id="countdown"></b> · Midnight ET</p></section>
    <section class="panel recent"><div class="panel-head"><h2>Recent skills</h2><a class="small-link" href="#archive">Archive</a></div><div class="recent-list">${rows}</div></section>
    </div>
    <section class="panel about"><div><div class="panel-head"><h2>About Fiscaily</h2><img class="about-mark" src="./assets/fiscaily.svg" width="18" height="21" alt=""></div>
          <p>Built by a finance student, Fiscaily helps you practice the basics between classes, from reading an income statement to valuing a business.</p>
    </div><a href="#glossary" class="btn secondary">${icon("readings")} Browse glossary</a></section>`;
}
function bookmarkButton(day, entry, compact = false) {
  const saved = Boolean(entry?.saved);
  const label = saved ? "Remove bookmark" : "Bookmark skill";
  return `<button type="button" class="${compact ? "icon-button" : "btn secondary"} bookmark-control" data-bookmark="${day}" aria-pressed="${saved}" aria-label="${label} for ${lessonFor(day).title}" title="${label}">${icon("bookmark")}${compact ? "" : `<span>${saved ? "Bookmarked" : "Bookmark skill"}</span>`}</button>`;
}
function collectionPage(type, today, state) {
  const saved = type === "bookmarks";
  const days = saved ? savedDays(state, today) : Array.from({length: today+1}, (_,i)=>today-i);
  const title = saved ? "Bookmarks" : "Skill archive";
  const lead = saved ? "Your saved daily skills, ready to revisit." : "Revisit every daily challenge at your own pace.";
  const head = pageHead(title, lead, today);
  if (!days.length) return `${head}<section class="panel empty"><div class="empty-icon">${icon("bookmark")}</div><h2>Save your first skill</h2><p>Use the bookmark on any lesson to keep its example and practice question here.</p><a class="btn primary" href="#skills">${icon("skill")}Open daily skill</a></section>`;
  const rows = days.map(day => {
    const lesson = lessonFor(day);
    return `<li class="library-row"><a class="library-item" href="${skillHref(day, today)}">${badge(lesson)}<span class="row-copy"><b>${lesson.title}</b><small>${lesson.topic} <span class="interpunct">·</span> #${challengeNumber(day)}</small></span>
      <time class="library-date" datetime="${dateFor(day).toISOString().slice(0,10)}">${day === today ? "Today" : dayLabel(day, {month: "short", day: "numeric"})}</time>
      <span class="status-pill ${state[day]?.done ? "done" : ""}">${state[day]?.done ? icon("check") : ""}${lessonStatus(state[day])}</span></a>
      ${bookmarkButton(day, state[day], true)}</li>`;
  }).join("");
  return `${head}<section class="panel collection"><div class="panel-head"><h2>${saved ? "Saved skills" : "All challenges"}</h2><span class="count-pill">${days.length} ${days.length === 1 ? "skill" : "skills"}</span></div><ul class="library-list">${rows}</ul></section>`;
}
function practiceContent(lesson, entry) {
  if (entry?.done) {
    return `<div class="stage-label">${icon("check")}Practice complete</div>
      <h2 id="practice-heading" tabindex="-1">You’ve got it.</h2><p>${lesson.scenario}</p>
      <div class="worked-result"><b>${displayAnswer(lesson)}</b><span>${lesson.solution}</span></div>
      <div class="result-actions"><button type="button" class="btn primary" id="share">${icon("copy")}Copy result</button>
      <button id="card" type="button" class="btn secondary">View result card</button><button id="replay" class="btn secondary" type="button">Practice again</button><span class="note">Solved in ${entry.tries} ${entry.tries === 1 ? "try" : "tries"}</span></div><p class="feedback" id="share-feedback" role="status"></p>`;
  }
  if (entry?.play) {
    return `<div class="stage-label">${icon("target")}Apply the skill</div><h2 id="practice-heading">Your turn</h2>
      <p>${lesson.scenario}</p>${controls(lesson,entry)}`;
  }
  return `<div class="stage-label">${icon("skill")}Learn the skill</div><h2 id="practice-heading">A quick example</h2>
    <p class="example">${lesson.example}</p><button id="play" type="button" class="btn primary">${icon("play")}Try the challenge</button>`;
}
function dailyPage(day, today, state, replay = false) {
  const lesson = lessonFor(day);
  const entry = state[day];
  const stages = entry?.done ? 2 : entry?.play ? 1 : 0;
  return `${pageHead(day === today ? "Daily skill" : "Past skill", "Read the idea, then try it in a fresh scenario.", day)}
    <div class="lesson-grid">
      <div class="lesson-left">
        <section class="panel lesson-summary"><div class="lesson-meta"><span class="topic-chip">${icon(topicIcons[lesson.topic])}${lesson.topic}</span><span>Challenge #${challengeNumber(day)}</span></div>
          <h2>${lesson.title}</h2>${explain(lesson)}
          ${stages > 0 ? `<details class="worked-example"><summary>${icon("skill")}Worked example${icon("chevron")}</summary><p>${lesson.example}</p></details>` : ""}</section>
        <section class="panel practice" aria-labelledby="practice-heading">${practiceContent(lesson, replay ? {play:true} : entry)}</section>
      </div>
      <aside class="panel practice-progress" aria-label="Lesson progress"><div class="panel-head"><h2>Your practice</h2><span class="metric-symbol">${icon("steps")}</span></div>
        <div class="progress-overview">${ring(stages, 2, `${stages} of two steps completed`)}<span><b>${stages === 2 ? "Completed" : stages === 1 ? "In progress" : "Ready to start"}</b><small>Lesson progress</small></span></div>
        <ol class="stage-list"><li class="${stages >= 1 ? "finished" : "current"}"><span class="stage-marker">${icon(stages >= 1 ? "check" : "skill")}</span>Learn the method</li>
        <li class="${stages === 2 ? "finished" : stages === 1 ? "current" : ""}"><span class="stage-marker">${icon(stages === 2 ? "check" : "target")}</span>Apply it yourself</li></ol>
        ${bookmarkButton(day, entry)}<span class="sr" id="bookmark-message" role="status"></span>
      </aside>
    </div>`;
}

export { homePage, dailyPage, collectionPage };
