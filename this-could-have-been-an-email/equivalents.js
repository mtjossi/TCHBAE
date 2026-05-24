const EQUIVALENTS = {
  consumer: [
    { cost: 2, text: 'a gas station hot dog (optimist)' },
    { cost: 3, text: 'a cup of coffee' },
    { cost: 5, text: 'a fancy latte with oat milk and existential dread' },
    { cost: 8, text: 'a burrito that will change your afternoon' },
    { cost: 12, text: 'lunch at Chipotle (guac included, you baller)' },
    { cost: 15, text: 'a month of Netflix' },
    { cost: 20, text: 'two months of Netflix (who are we kidding)' },
    { cost: 25, text: 'a large pizza delivered to your actual door' },
    { cost: 30, text: 'a month of Spotify' },
    { cost: 40, text: 'a decent bottle of whiskey you hide from guests' },
    { cost: 45, text: 'a decent bottle of wine' },
    { cost: 50, text: 'a new pair of sweatpants — your 7th pair' },
    { cost: 60, text: 'a new video game' },
    { cost: 70, text: 'a weighted blanket to cry under' },
    { cost: 80, text: 'dinner for two at a nice restaurant' },
    { cost: 100, text: 'a pair of Crocs you will defend passionately' },
    { cost: 120, text: 'a mechanical keyboard that goes clack' },
    { cost: 150, text: 'a pair of AirPods' },
    { cost: 200, text: 'a full tank of gas and a bag of beef jerky' },
    { cost: 250, text: 'a Roomba you will name and anthropomorphize' },
    { cost: 300, text: 'a weekend at a mediocre AirBnB' },
    { cost: 350, text: 'a Nintendo Switch' },
    { cost: 400, text: 'a flight to somewhere you actually want to be' },
    { cost: 500, text: 'a standing desk' },
    { cost: 600, text: 'a year of therapy copays (you need it)' },
    { cost: 700, text: 'an espresso machine for your kitchen' },
    { cost: 800, text: 'a very nice office chair (Herman Miller)' },
    { cost: 1000, text: 'a Peloton that will become a laundry rack' },
    { cost: 1200, text: 'a weekend trip to Bali' },
    { cost: 1500, text: 'a gaming PC that can run Crysis' },
    { cost: 2000, text: 'a MacBook Air' },
    { cost: 3000, text: 'a used motorcycle (mid-life crisis sold separately)' },
    { cost: 4000, text: 'a high-end mattress you will oversleep on' },
    { cost: 5000, text: 'a used Honda Civic' },
    { cost: 8000, text: 'a Disney vacation your kids will forget' },
    { cost: 12000, text: 'a semester of community college' },
    { cost: 20000, text: 'a down payment on a tiny house' },
  ],
  time: [
    { cost: 20, text: 'an hour of a freelance graphic designer' },
    { cost: 35, text: 'an hour of an Uber driver in surge pricing' },
    { cost: 50, text: 'an hour of a junior developer' },
    { cost: 75, text: 'an hour of a plumber (emergency rates)' },
    { cost: 100, text: 'an hour of a mid-level consultant billing 40hrs a week and working 12' },
    { cost: 150, text: 'an hour of a senior engineer' },
    { cost: 200, text: 'an hour of a wedding photographer (seasonal)' },
    { cost: 250, text: 'an hour of a corporate lawyer doing document review' },
    { cost: 300, text: 'an hour of a partner at a law firm' },
    { cost: 400, text: 'an hour of a celebrity keynote speaker (budget tier)' },
    { cost: 500, text: 'an hour of a McKinsey consultant' },
    { cost: 750, text: 'an hour of a private jet pilot (just the pilot, not the jet)' },
    { cost: 1000, text: 'an hour of a big-4 partner billing in 6-minute increments' },
    { cost: 2000, text: 'an hour of Beyoncé acknowledging your existence' },
    { cost: 5000, text: 'an hour of a Fortune 500 CEO (while golfing)' },
  ],
  absurd: [
    { cost: 1, text: 'a single high-five from a stranger' },
    { cost: 4, text: '16 gumball machine runs (1 in 4 will be grape)' },
    { cost: 5, text: '1,000 paperclips (why not?)' },
    { cost: 10, text: 'a "World\'s Best Boss" mug — ironic edition' },
    { cost: 15, text: 'a USB pet rock (it does nothing, like the meeting)' },
    { cost: 20, text: 'a bag of 200 mini rubber ducks' },
    { cost: 25, text: 'a bulk pack of sticky notes' },
    { cost: 30, text: 'a self-help book you won\'t finish' },
    { cost: 40, text: 'a "Live, Laugh, Leverage" wall decal' },
    { cost: 50, text: 'a giant beanbag chair shaped like a donut' },
    { cost: 60, text: 'a year of LinkedIn Premium (still unemployed)' },
    { cost: 75, text: 'a popcorn machine for your cubicle (HR will love it)' },
    { cost: 100, text: 'a corporate-branded fleece vest' },
    { cost: 125, text: 'a karaoke machine no one asked for' },
    { cost: 150, text: 'a framed motivational poster of a cat hanging on a branch' },
    { cost: 175, text: 'a waffle maker shaped like the Death Star' },
    { cost: 200, text: 'a mini fridge stocked exclusively with LaCroix' },
    { cost: 250, text: 'a fog machine for dramatic exits' },
    { cost: 300, text: 'a "company culture" consulting session (the irony)' },
    { cost: 350, text: 'a life-size cardboard cutout of yourself' },
    { cost: 400, text: 'a "team building" axe-throwing session' },
    { cost: 500, text: 'a professional headshot of your dog' },
    { cost: 600, text: 'a year of sourdough bread starter kits you will kill' },
    { cost: 750, text: 'a Segway tour of a city you already live in' },
    { cost: 900, text: 'a life coach who will tell you to "trust the process"' },
    { cost: 1000, text: 'a "synergy" motivational poster (framed, museum glass)' },
    { cost: 1500, text: 'a hot tub that seats 6 of your closest enemies' },
    { cost: 2000, text: 'a claw machine filled with company swag' },
    { cost: 3000, text: 'a bouncy castle (assembly required, dignity not included)' },
    { cost: 5000, text: 'an actual espresso machine for the office' },
    { cost: 8000, text: 'a llama (the animal, not the startup)' },
    { cost: 15000, text: 'a company retreat to a murder mystery mansion' },
  ],
  subscription: [
    { cost: 5, text: 'a month of Apple iCloud (50GB — barely)' },
    { cost: 7, text: 'a month of Notion Plus' },
    { cost: 10, text: 'a month of Discord Nitro (animated avatar, wow)' },
    { cost: 12, text: 'a month of GitHub Copilot' },
    { cost: 13, text: 'a month of Disney+ (with ads, you peasant)' },
    { cost: 15, text: 'a month of HBO Max (and still nothing to watch)' },
    { cost: 18, text: 'a month of YouTube Premium (skip the VPN ads)' },
    { cost: 20, text: 'a month of ChatGPT Plus' },
    { cost: 25, text: 'a month of Adobe Lightroom (1TB plan)' },
    { cost: 30, text: 'a month of Figma Professional' },
    { cost: 35, text: 'a month of Amazon Prime (free returns, bad decisions)' },
    { cost: 40, text: 'a month of a meal kit you will let wilt' },
    { cost: 50, text: 'a month of AWS (yes, just one month)' },
    { cost: 55, text: 'a month of Adobe Creative Cloud (cancel anytime, they said)' },
    { cost: 60, text: 'a month of a gym membership you haven\'t used since January' },
    { cost: 75, text: 'a month of a coworking space (free cold brew, forced small talk)' },
    { cost: 100, text: 'a month of Salesforce for a team of 1' },
    { cost: 150, text: 'a month of a personal trainer (3 sessions, all rescheduled)' },
    { cost: 200, text: 'a month of a SaaS tool nobody on the team uses' },
    { cost: 500, text: 'a month of Datadog for a side project with 3 users' },
    { cost: 1000, text: 'a month of Slack Enterprise (still green dots, still ignored)' },
  ]
};

function findClosestEquivalents(totalCost) {
  const results = [];
  const categories = ['consumer', 'absurd', 'subscription'];

  categories.forEach(cat => {
    const items = EQUIVALENTS[cat];
    if (!items || items.length === 0) return;

    let best = items[0];
    let bestDiff = Math.abs(totalCost - best.cost);

    items.forEach(item => {
      const diff = Math.abs(totalCost - item.cost);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = item;
      }
    });

    results.push(`• ${best.text} ($${best.cost})`);
  });

  return results;
}
