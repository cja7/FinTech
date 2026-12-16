const dollar = n => '$' + Number(n.toFixed(2)).toLocaleString('en-US');
const price = () => ({
  label: 'Price per item',
  clue: 'Only the items people buy bring in money.'
});
const margin = (sales, costs) => ({
  label: 'Profit margin', max: 100, step: 1, circle: true,
  bars: v => [['Profit', sales*v/100], ['Expenses', sales*(100-v)/100]],
  clue: 'Use sales and the costs of running the cart or shop. Opening cash is separate.',
  rows: [['Sales',sales],['Expenses',costs],['Cash at opening',40]],
  required: [0,1], prompt: 'Select the two figures you need to calculate profit.'
});
const unit = () => ({
  label: 'Price per item',
  clue: 'All items share the total cost equally.'
});
const change = () => ({
  label: 'Growth rate',
  clue: 'Use the original count as your starting point.'
});
const contribution = (make, pack) => ({
  label:'Contribution per item',
  rows:[['Production',make],['Monthly rent',80],['Packaging',pack]], required:[0,2],
  prompt:'Select the costs that increase with each sale.',
  clue:'Would you pay rent even if you sold nothing?'
});
const runway = (cash, burn) => ({
  label:'Months of runway', max:Math.ceil(cash/burn)+4, step:1, line:true,
  bars:v=>[['Starting cash',cash],['Cash used',v*burn]],
  clue:'Only the gap between monthly spending and income comes out of savings.'
});
const average = () => ({
  label:'Average ticket price',
  clue:'Give each ticket the same weight, even when one group is larger.',
  formula:['Total revenue','Tickets sold','Ticket types'], operator:'÷', requiredOrder:[0,1]
});

export const originals = [
  price(),margin(300,225),unit(),change(),
  contribution(7,1),runway(1200,240),average()
];
export const glossary = [
  ['Breaking even','Sales cover the full cost, leaving zero profit.'],
  ['Profit margin','The share of sales left after expenses. A 10% margin means keeping 10 cents per dollar.'],
  ['total price','The amount paid for the entire pack.'],
  ['starting value','The original number used as the baseline for a percentage change.'],
  ['fixed costs','Bills that stay the same as sales change, such as monthly rent.'],
  ['available cash','Money you can spend now, excluding payments you are still waiting for.'],
  ['revenue','Money earned from sales before deducting costs.']
];

// Stable inputs for each date keep archived scenarios reproducible.
export function scheduled(day, lessons) {
  const week = Math.floor(day / 7);
  const shop = ['campus café','bike shop','student bookstore','print studio','food truck'][week%5];
  const index = day%7;
  const base = lessons[index];
  const value = (n, offset=0) => (week*7+offset)%n;
  const build = (scenario, answer, activity, solution, hint) => ({
    ...base, scenario, answer, activity, solution, hint,
    feedback: v => (v < answer ? 'A little low. ' : 'A little high. ') + activity.clue
  });
  if (index === 0) {
    const sales = 1000+value(19)*100, costs = sales*.6, overhead = sales*.2;
    const extra = 20+value(10)*10;
    const earned = sales*.2-extra;
    const activity = {
      label:'Operating income',
      rows:[['Revenue',sales,sales+200],['Cost of goods',costs,costs+150],['Rent',overhead,overhead],['Advertising',0,50+extra]],
      required:[1,3],prompt:'Select the two expenses that increased.',
      clue:'Start with this month’s revenue. Deduct all three expenses, including rent.'
    };
    return { ...build('The '+shop+' sold more this month. Find the two rising costs, then estimate this month’s operating income.',earned,activity,
      'Revenue rose $200, but expenses rose '+dollar(200+extra)+'. Operating income fell by '+dollar(extra)+' to '+dollar(earned)+'.',
      dollar(sales+200)+' − '+dollar(costs+150)+' − '+dollar(overhead)+' − '+dollar(50+extra)+'.'),
      title:'Friday case · Rising sales',topic:'Analysis',term:['Operating income','Revenue less the cost of goods and operating expenses, before interest and taxes.'],
      method:'Operating income shows what the business earns from its usual work. Subtract the cost of goods and all operating expenses from revenue. Sales can grow even as earnings shrink.',
      example:'With $800 in sales, $400 in goods and $250 in other operating costs, the business earns $150.'};
  }
  if (index === 1) {
    const sales=500+value(17)*100, rate=12+value(24), costs=sales*(100-rate)/100;
    return build('A '+shop+' has '+dollar(sales)+' in sales and '+dollar(costs)+' in expenses. What is its profit margin?',rate,margin(sales,costs),
      dollar(sales-costs)+' of profit divided by '+dollar(sales)+' in sales gives '+rate+'%.','Subtract expenses, then divide by '+dollar(sales)+' and multiply by 100.');
  }
  if (index === 2 && week%2 === 0) {
    const each = 1+value(6)*.25;
    const a=unit();
    a.formula=['6 for '+dollar(6*each),'8 for '+dollar(8*(each+.5)),'4 for '+dollar(4*(each+.25))];
    a.order=[1,0,2];
    a.requiredOrder=[0,2,1];
    a.operator='‹';
    return build('Compare three packs of notebooks. Rank them, then set the price per notebook for the best deal.',each,a,
      'The six-pack costs '+dollar(each)+' per notebook. The four-pack costs 25 cents more per notebook and the eight-pack costs 50 cents more.','Divide each pack price by the number of notebooks in it.');
  }
  if (index === 2) {
    const count=6+value(12), each=1+value(11)*.25, total=count*each;
    return build('A '+shop+' buys '+count+' reusable cups for '+dollar(total)+'. What does each cup cost?',each,unit(),
      dollar(total)+' divided by '+count+' gives '+dollar(each)+' per cup.','Divide the pack price by '+count+'.');
  }
  if (index === 3 && week%2 === 0) {
    const count=10+value(13), each=4+value(12), total=count*each;
    return {...lessons[0], activity:price(),answer:each,
      scenario:'The '+shop+' spent '+dollar(total)+' on samples. At '+count+' expected sales, what price just covers the bill?',
      solution:dollar(total)+' spread across '+count+' sales is '+dollar(each)+' per sale.',
      hint:'Divide '+dollar(total)+' by '+count+'.',feedback:v=>'Sales would bring in '+dollar(v*count)+'. Compare that with '+dollar(total)+'.'};
  }
  if (index === 3) {
    const before=100+value(13)*20, rate=5+value(12)*5, after=before+before*rate/100;
    return build('A '+shop+' went from '+before+' to '+after+' orders in a week. What was the percentage increase?',rate,change(),
      'The '+(after-before)+' additional orders represent '+rate+'% of the original '+before+'.','Divide '+(after-before)+' by '+before+' and multiply by 100.');
  }
  if (index === 4 && week%2===0) {
    const budget=500+value(8)*100, rate=20+value(7)*5, reserve=budget*rate/100;
    return {title:'Budget allocation',topic:'Cash flow',unit:'%',answer:rate,
      term:['Reserve','Cash set aside for a specific need or an unexpected bill.'],
      method:'Reserve part of a budget before you spend it. Divide the amount you need to keep by the full budget and multiply by 100 to get the share to set aside.',
      example:'Keeping $60 out of $300 means reserving 20%. The other $240 is available to spend.',
      scenario:'The '+shop+' has '+dollar(budget)+' for an event. Set aside exactly '+dollar(reserve)+' for refunds. What percentage should you reserve?',
      activity:{label:'Reserve share',circle:true,step:1,max:100,clue:'Together the two parts must equal the full event budget.',bars:v=>[['Reserved',budget*v/100],['Available',budget*(100-v)/100]]},
      hint:'Divide '+dollar(reserve)+' by '+dollar(budget)+' and multiply by 100.',
      solution:'Reserving '+rate+'% covers refunds and leaves '+dollar(budget-reserve)+' for the event.',
      feedback:v=>'You set aside '+dollar(budget*v/100)+'. Compare this with the refund target.'};
  }
  if (index === 4) {
    const sale=14+value(16), make=4+value(6), pack=1+value(3), net=sale-make-pack;
    return build('A '+shop+' sells a gift box for '+dollar(sale)+'. Use the cost sheet to find the contribution per box.',net,contribution(make,pack),
      dollar(sale)+' less '+dollar(make+pack)+' in variable costs leaves '+dollar(net)+' per box.','Subtract production and packaging from the selling price.');
  }
  if (index === 5) {
    const months=3+value(10), burn=75+value(9)*25, cash=burn*months;
    return build('A '+shop+' has '+dollar(cash)+' in cash. It receives $800 and spends '+dollar(800+burn)+' each month. How long will the cash last?',months,runway(cash,burn),
      'At '+dollar(burn)+' of cash used monthly, '+dollar(cash)+' lasts '+months+' months.','Divide cash by the monthly gap of '+dollar(burn)+'.');
  }
  const low=5+value(8), count=10+value(11), avg=low+2;
  return build('A benefit show sells '+count*2+' tickets at '+dollar(low)+' and '+count+' at '+dollar(low+6)+'. What is the average ticket price?',avg,week%2 ? average() : {label:'Average ticket price',clue:'Count each ticket sold, including both groups.'},
    dollar(3*count*avg)+' in revenue divided by '+3*count+' tickets gives '+dollar(avg)+'.','Add the revenue from both groups, then divide by '+3*count+'.');
}
