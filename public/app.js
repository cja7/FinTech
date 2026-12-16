import {track} from './metrics.js';
import { bindPractice, validate, resultCard } from "./practice.js";
import { dayAt, challengeNumber, lessonFor } from "./data.js";
import { treePage, bindTree, glossaryPage, topics, bindPreviews } from "./course.js";
import { setupAccount, storageKey, readState, synchronize } from "./account.js?v=2";
import { homePage, dailyPage, collectionPage } from "./pages.js";

const main = document.getElementById("main");
const nav = document.querySelector(".topnav");
const navLinks = [...nav.querySelectorAll("a")];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let storageAvailable = true;
let state = readState();
let today = dayAt();
let route = getRoute();
let pageAnimation = null;
let navigationSequence = 0;
function changeEntry(day, change) {
  if (storageAvailable) state = readState();
  const entry = state[day] ?? {tries: 0};
  state[day] = {...entry, ...change(entry)};
  const updated=state[day];
  track(day,entry,updated);
  if (!entry.play && updated.play) updated.started=today;
  if (!entry.done && updated.done) updated.finished=today;
  if (entry.saved!==updated.saved) updated.marked=Date.now();
  try {
    localStorage.setItem(storageKey(), JSON.stringify(state));
    synchronize();
  }
  catch { storageAvailable = false; }
  return state[day];
}
function getRoute() {
  const hash = location.hash.slice(1);
  const tree=/^tree(?:\/(\d+))?$/.exec(hash);
  if(tree) return {tab:'tree',day:topics[Number(tree[1])] ? Number(tree[1]) : 0};
  if(hash==='glossary') return {tab:'glossary',day:today};
  const archiveDay = /^skill\/(\d+)$/.exec(hash);
  if (archiveDay && Number(archiveDay[1]) <= today) return {tab: "skills", day: Number(archiveDay[1])};
  return {tab: ["skills", "archive", "bookmarks"].includes(hash) ? hash : "home", day: today};
}
function moveNavIndicator() {
  const active = nav.querySelector('[aria-current="page"]');
  if (!active) {nav.querySelector(".nav-glide").style.opacity=0;return;}
  const indicator = nav.querySelector(".nav-glide");
  indicator.style.width = `${active.offsetWidth}px`;
  indicator.style.transform = `translateX(${active.offsetLeft}px)`;
  indicator.style.opacity = 1;
}
function selectNav() {
  navLinks.forEach(link => {
    if (link.dataset.nav === route.tab) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  moveNavIndicator();
}
let closePreview;
function render(replay = false) {
  closePreview?.();
  closePreview=undefined;
  main.onpointerdown=main.onkeydown=null;
  selectNav();
  if (route.tab === "home") {
    main.innerHTML = homePage(today, state);
    updateClock();
    const info=main.querySelector('#day-info');
    for(const cell of main.querySelectorAll('.day')) {
      cell.onfocus=cell.onmouseenter=cell.onclick=()=>info.textContent=cell.title;
    }
  } else if(route.tab==='tree') {
    main.innerHTML=treePage(state,route.day);
    bindTree(main,route.day,state,changeEntry,render);
  } else if(route.tab==='glossary') {
    main.innerHTML=glossaryPage();
    main.querySelector('input').oninput=e=>{
      const term=e.target.value.trim().toLowerCase();
      for(const row of main.querySelectorAll('details')) row.hidden=!row.textContent.toLowerCase().includes(term);
      main.querySelector('.glossary > p').hidden=!!main.querySelector('details:not([hidden])');
    };
  } else if (route.tab === "skills") {
    main.innerHTML = dailyPage(route.day, today, state, replay);
    bindPractice(main, lessonFor(route.day));
  }
  else main.innerHTML = collectionPage(route.tab, today, state);
  if (route.tab==="home" || route.tab==="tree") closePreview=bindPreviews(main);
  document.title = `${route.tab === "skills" ? lessonFor(route.day).title : main.querySelector("h1").textContent} · Fiscaily`;
}
function dismissPreview() { closePreview?.(); }
window.addEventListener('scroll',dismissPreview,{passive:true});
window.addEventListener('resize',dismissPreview);
function enter(element, distance = 6) {
  if (reduceMotion.matches || !element?.animate) return;
  return element.animate([{opacity: .35, transform: `translateY(${distance}px)`}, {opacity: 1, transform: "translateY(0)"}], {duration: 210, easing: "cubic-bezier(.2,.75,.25,1)"});
}
async function navigate() {
  const next = getRoute();
  if (next.tab === route.tab && next.day === route.day) return;
  if(route.tab==='tree' && next.tab==='tree' && !main.inert) {
    route=next;
    const view=main.querySelector('.viewport');
    const offset=[view.scrollLeft,view.scrollTop];
    const width=view.firstElementChild.style.width;
    render();
    const updated=main.querySelector('.viewport');
    updated.firstElementChild.style.width=width;
    updated.scrollTo(...offset);
    enter(main.querySelector('.study'));
    if(innerWidth<800) main.querySelector('.study').scrollIntoView({block:'nearest'});
    return;
  }
  const sequence = ++navigationSequence;
  route = next;
  selectNav();
  pageAnimation?.cancel();
  if (!reduceMotion.matches && main.animate) {
    main.inert = true;
    pageAnimation = main.animate([{opacity: 1}, {opacity: .16, transform: "translateY(-3px)"}], {
      duration: 85, easing: "ease-in", fill: "both"
    });
    try { await pageAnimation.finished; } catch {}
    if (sequence !== navigationSequence) return;
    pageAnimation.cancel();
  }
  render();
  main.inert = false;
  window.scrollTo({top: 0, behavior: "instant"});
  main.querySelector("h1").focus({preventScroll: true});
  pageAnimation = enter(main);
}
function refreshDay() {
  const next = dayAt();
  if (today === next) return;
  today = next;
  route = getRoute();
  render();
}
function focusStage(selector) {
  const target = main.querySelector(selector);
  if (!target) return;
  target.focus({preventScroll: true});
  const rect = target.getBoundingClientRect();
  if (rect.bottom > innerHeight - 24 || rect.top < 0) target.scrollIntoView({block: "center", behavior: reduceMotion.matches ? "instant" : "smooth"});
}
function switchStage(replay, solved) {
  const oldHeight = main.querySelector(".practice").offsetHeight;
  const previousRing = main.querySelector(".ring-ink").getAttribute("stroke-dasharray");
  const definitionOpen = main.querySelector(".term")?.getAttribute("aria-expanded") === "true";
  render(replay);
  if (definitionOpen) main.querySelector(".term")?.click();
  const panel = main.querySelector(".practice");
  const heading = panel.querySelector("h2");
  heading.tabIndex = -1;
  if (!reduceMotion.matches && panel.animate) {
    const timing = {duration: 300, easing: "cubic-bezier(.2,.75,.25,1)"};
    panel.animate([{height:oldHeight+"px", overflow:"clip"}, {height:panel.offsetHeight+"px", overflow:"clip"}],timing);
    const ring = main.querySelector(".ring-ink");
    ring.animate([{strokeDasharray:previousRing},{strokeDasharray:ring.getAttribute("stroke-dasharray")}],timing);
    panel.classList.add(solved ? "solved" : "started");
  }
  focusStage("#practice-heading");
}
function showMistake(message, target) {
  const feedback = main.querySelector("#answer-feedback");
  feedback.textContent = message;
  if (!reduceMotion.matches && target?.animate) {
    target.animate([0,-3,2,-1,0].map(x=>({transform:"translateX("+x+"px)"})), {duration:230});
  }
  enter(feedback, 3);
}
function toggleBookmark(button) {
  const day = Number(button.dataset.bookmark);
  const entry = changeEntry(day, old => ({saved: !old.saved}));
  if (route.tab === "bookmarks" && !entry.saved) {
    const oldIndex = [...main.querySelectorAll("[data-bookmark]")].indexOf(button);
    render();
    const left = [...main.querySelectorAll("[data-bookmark]")];
    (left[Math.min(oldIndex, left.length - 1)] || main.querySelector(".empty .btn"))?.focus();
    return;
  }
  const label = entry.saved ? "Remove bookmark" : "Bookmark skill";
  button.setAttribute("aria-pressed", String(entry.saved));
  button.setAttribute("aria-label", `${label} for ${lessonFor(day).title}`);
  button.title = label;
  const words = button.querySelector("span");
  if (words) words.textContent = entry.saved ? "Bookmarked" : "Bookmark skill";
  const message = document.querySelector("#bookmark-message");
  if (message) message.textContent = entry.saved ? "Saved to your bookmarks." : "Bookmark removed.";
}
main.addEventListener("click", async event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.hasAttribute("data-bookmark")) { toggleBookmark(button); return; }
  if (button.id === "play" || button.id === "replay") {
    const replay = button.id === "replay";
    if (!replay) changeEntry(route.day, () => ({play: true}));
    switchStage(replay, false);
  }
  if (button.id === "card") {
    try {
      await resultCard(lessonFor(route.day).title, challengeNumber(route.day), state[route.day].tries);
    } catch {
      const status = main.querySelector("#share-feedback");
      if (status) status.textContent = "Couldn’t save the image. Use Copy result instead.";
    }
  }
  if (button.id === "share") {
    const entry = state[route.day];
    const message = `Fiscaily #${challengeNumber(route.day)} · Solved in ${entry.tries} ${entry.tries === 1 ? "try" : "tries"} 🟩`;
    const feedback = document.getElementById("share-feedback");
    try {
      await navigator.clipboard.writeText(message);
      feedback.textContent = "Result copied.";
    } catch { feedback.textContent = message; }
  }
});
main.addEventListener("submit", event => {
  if (event.target.id !== "answer") return;
  event.preventDefault();
  const input = document.getElementById("guess");
  if (!input.validity.valid || !Number.isFinite(input.valueAsNumber)) return;
  const value = input.valueAsNumber;
  const lesson = lessonFor(route.day);
  const issue = validate(event.target,lesson.activity);
  if (issue) {
    showMistake(issue, event.target.querySelector("fieldset"));
    return;
  }
  changeEntry(route.day, previous => previous.done ? {} : {play: true, tries: previous.tries + 1, last: value, done: value === lesson.answer});
  if (value === lesson.answer) {
    switchStage(false, true);
  } else {
    showMistake(lesson.feedback(value), input.closest(".guess-wrap, .adjust"));
    if (input.type === "number") input.select();

  }
});
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener("hashchange", navigate);
window.addEventListener("resize", moveNavIndicator);
if (window.ResizeObserver) new ResizeObserver(moveNavIndicator).observe(nav);
document.fonts?.ready.then(moveNavIndicator);
window.addEventListener("storage", event => {
  if (event.key !== storageKey() && event.key !== null) return;
  const oldGuess = main.querySelector("#guess")?.value;
  const hintOpen = Boolean(main.querySelector(".hint")?.open);
  const editing = document.activeElement?.id === "guess";
  state = readState();
  render();
  const guess = main.querySelector("#guess");
  if (guess && oldGuess !== undefined) {
    guess.value = oldGuess;
    guess.dispatchEvent(new Event("input", {bubbles:true}));
  }
  if (hintOpen && main.querySelector(".hint")) main.querySelector(".hint").open = true;
  if (editing) guess?.focus({preventScroll: true});
});
document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshDay(); });
window.setInterval(refreshDay, 30000);
render();

function updateClock() {
  const clock=document.getElementById('countdown');
  if(!clock) return;
  const now=Date.now();
  let low=now, high=now+26*3600000;
  while(high-low>1000) {
    const middle=Math.floor((low+high)/2);
    if(dayAt(new Date(middle))===today) low=middle;
    else high=middle;
  }
  const minutes=Math.ceil((high-now)/60000);
  clock.textContent=Math.floor(minutes/60)+'h '+minutes%60+'m';
}
setInterval(updateClock,30000);
setupAccount(force=>{
  state=readState();
  if(force || !main.querySelector('#answer,#tree-answer')) render();
});
