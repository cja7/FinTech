import { originals, glossary, scheduled } from "./activities.js";
const lessons = [
  {
    title: "Break-even pricing", topic: "Pricing",
    method: "Breaking even means sales cover every dollar you spent. To find the lowest price that will do that, divide the full cost by the number of items you expect people to buy. Unsold items still cost money to make.",
    example: "A $90 print run needs 15 sales at $6 each to cover its cost.",
    scenario: "Your club pays $240 to print 30 shirts and expects to sell 20. What minimum price per shirt covers the bill?",
    unit: "USD", answer: 12, hint: "Divide $240 by the 20 expected sales.",
    solution: "$240 divided by 20 expected sales is $12 per shirt.",
    feedback: v => `At that price, 20 sales bring in $${formatNumber(v * 20)}. Compare that with the $240 print bill.`
  },
  {
    title: "Profit margin", topic: "Analysis",
    method: "Profit margin tells you how much of each sales dollar becomes profit. Divide profit by sales, then multiply by 100.",
    example: "A $2 profit on $10 of sales gives a 20% margin.",
    scenario: "A coffee cart sells $300 of drinks. All expenses total $225. What is its profit margin?",
    unit: "%", answer: 25, hint: "Subtract expenses from sales to find profit first.",
    solution: "The cart keeps $75 of its $300 in sales. That’s 25 cents of profit per sales dollar.",
    feedback: v => `A ${formatNumber(v)}% margin would mean $${formatNumber(300 * v / 100)} profit on $300 of sales. Actual profit is $75.`
  },
  {
    title: "Unit pricing", topic: "Comparison",
    method: "Divide the total price by the number of items to compare packs of different sizes.",
    example: "A $15 pack of six costs $2.50 per item.",
    scenario: "The campus shop sells a box of 12 markers for $21. What does one marker cost?",
    unit: "USD", answer: 1.75, hint: "Divide the box price by 12.",
    solution: "$21 divided by 12 markers gives a unit price of $1.75.",
    feedback: v => `Twelve markers at your price would cost $${formatNumber(12 * v)}. The box costs $21.`
  },
  {
    title: "Percent change", topic: "Analysis",
    method: "Measure a change against the starting value. Divide the difference by the original amount and multiply by 100.",
    example: "Sales rising from $80 to $100 increased by 25%.",
    scenario: "A zine sold 40 copies last month and 52 this month. By what percentage did sales increase?",
    unit: "%", answer: 30, hint: "Compare the 12 extra copies with the original 40.",
    solution: "The zine sold 12 more copies. Dividing 12 by the original 40 gives a 30% increase.",
    feedback: v => `A ${formatNumber(v)}% rise from 40 would produce ${formatNumber(40 * (1 + v / 100))} copies. The actual count is 52.`
  },
  {
    title: "Contribution per sale", topic: "Pricing",
    method: "Subtract the cost of making one extra item from its selling price. What remains helps cover fixed costs.",
    example: "An $8 poster that costs $3 to print contributes $5.",
    scenario: "A club sells tote bags for $18 each. Each bag costs $7 to make and $1 to package. How much does each sale contribute?",
    unit: "USD", answer: 10, hint: "Combine the two per-bag costs before subtracting.",
    solution: "The $18 sale covers $8 of per-bag costs and leaves $10 for fixed costs.",
    feedback: v => `Your answer plus the $8 per-bag costs totals $${formatNumber(v + 8)}. The sale brings in $18.`
  },
  {
    title: "Cash runway", topic: "Cash flow",
    method: "Divide available cash by the amount a project spends beyond its income each month. Assume both rates stay steady.",
    example: "With $900 and a monthly cash shortfall of $150, a project can run for six months.",
    scenario: "A student magazine has $1,200. Each month $100 comes in and $340 goes out. How many months can it cover the shortfall?",
    unit: "months", answer: 5, hint: "Monthly cash use is $340 minus $100.",
    solution: "The magazine uses $240 of savings each month. Its $1,200 will cover five months.",
    feedback: v => `Over ${formatNumber(v)} months the project would use $${formatNumber(240 * v)} from its starting cash.`
  },
  {
    title: "Weighted average", topic: "Analysis",
    method: "Multiply each price by the number sold, add the revenue, then divide by total units sold.",
    example: "Two $6 tickets and one $12 ticket average $8 per ticket.",
    scenario: "A show sells 20 student tickets at $9 and 10 guest tickets at $15. What is the average price paid per ticket?",
    unit: "USD", answer: 11, hint: "Divide the $330 in ticket sales by all 30 tickets.",
    solution: "Ticket sales total $330. Spread across 30 tickets, that’s $11 per ticket.",
    feedback: v => `At a $${formatNumber(v)} average, 30 tickets would generate $${formatNumber(30 * v)}. Actual revenue is $330.`
  }
];
const dayLength = 86400000;
const firstDay = Date.UTC(2026, 11, 4);
const easternDate = new Intl.DateTimeFormat("en-US", {timeZone: "America/New_York", year: "numeric", month: "numeric", day: "numeric"});
const formatNumber = value => new Intl.NumberFormat("en-US", {maximumFractionDigits: 2}).format(value);
const challengeNumber = day => String(day + 1).padStart(3, "0");
lessons.forEach((lesson, i) => {
  lesson.activity = originals[i];
  lesson.term = glossary[i];
});
const lessonFor = day => day <= 8 ? lessons[((day % 7) + 7) % 7] : scheduled(day, lessons);
function dayAt(time = new Date()) {
  const pieces = Object.fromEntries(easternDate.formatToParts(time).map(part => [part.type, part.value]));
  return Math.floor((Date.UTC(pieces.year, Number(pieces.month) - 1, pieces.day) - firstDay) / dayLength);
}
function dateFor(day) { return new Date(firstDay + day * dayLength); }
function dayLabel(day, options) {
  return dateFor(day).toLocaleDateString("en-US", {timeZone: "UTC", ...options});
}
function recentDays(today) {
  return Array.from({length: Math.min(7, Math.max(0, today + 1))}, (_, i) => today - i);
}
function displayAnswer(lesson) {
  if (lesson.unit === "USD") return `$${formatNumber(lesson.answer)}`;
  if (lesson.unit === "%") return `${lesson.answer}%`;
  return `${lesson.answer} ${lesson.unit}`;
}
const topicIcons = {Pricing: "pricing", Analysis: "chart", Comparison: "comparison", "Cash flow": "cash"};

export { lessons, formatNumber, challengeNumber, lessonFor, dayAt, dateFor, dayLabel, recentDays, displayAnswer, topicIcons };
