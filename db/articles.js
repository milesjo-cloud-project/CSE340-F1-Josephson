// News and rumor articles loaded by db/seed.js and db/add-news.js.
// Each one summarizes a real report; source_url links to it.
// category: 'news' = confirmed, 'rumor' = reported but not official.
// season: the season the story is about.

export const articles = [
    {
        title: 'Kimi Antonelli becomes the youngest champion in F1 history',
        slug: 'antonelli-youngest-champion',
        category: 'news',
        season: 2026,
        published_at: '2026-12-04T09:00:00Z',
        source_url: 'https://sports.yahoo.com/f1/articles/antonelli-already-won-f1-2026-154543057.html',
        body: `Kimi Antonelli wrapped up the 2026 drivers' title at the Mexico City Grand Prix on November 1, with races still to spare. He only needed ninth place, and finished third behind Max Verstappen and Lewis Hamilton.

At 20 years and 68 days old, the Mercedes driver is the youngest world champion the sport has ever had. The old record belonged to Sebastian Vettel, who was 23 when he won in 2010.

Antonelli is also the first Italian champion since Alberto Ascari in 1953. Going into the final round he had 10 wins this season, against three for his team-mate George Russell.`,
    },
    {
        title: 'Mercedes seal their ninth constructors\' title',
        slug: 'mercedes-ninth-constructors-title',
        category: 'news',
        season: 2026,
        published_at: '2026-12-04T10:00:00Z',
        source_url: 'https://sports.yahoo.com/f1/articles/antonelli-already-won-f1-2026-154543057.html',
        body: `Mercedes clinched the 2026 constructors' championship at the Brazilian Grand Prix, the team's ninth teams' title.

With Kimi Antonelli already crowned drivers' champion, it gives Mercedes its first title double since 2020.`,
    },
    {
        title: 'Abu Dhabi finale: what is still left to decide',
        slug: 'abu-dhabi-2026-finale-preview',
        category: 'news',
        season: 2026,
        published_at: '2026-12-04T11:00:00Z',
        source_url: 'https://sports.yahoo.com/f1/articles/antonelli-already-won-f1-2026-154543057.html',
        body: `Both titles are settled, but the season finale at Yas Marina on Sunday, December 6 still has two fights going on.

Third place in the drivers' standings is wide open. Going into the weekend George Russell had 282 points, Lewis Hamilton 275 and Lando Norris 274. Max Verstappen is safe in second on 316.

In the constructors' standings, Red Bull and McLaren arrived level on 456 points for third. Red Bull leads on countback with four wins to McLaren's three, and the gap in prize money between the two places is estimated at around $10 million.

The 2026 season ran to 22 rounds after the Bahrain and Saudi Arabian Grands Prix were cancelled in March.`,
    },
    {
        title: 'The 2027 calendar: 24 races, 10 Sprints and two returning tracks',
        slug: '2027-calendar-announced',
        category: 'news',
        season: 2027,
        published_at: '2026-09-16',
        source_url: 'https://www.skysports.com/f1/news/13588439/f1-2027-calendar-announced-with-bahrain-to-host-season-opener-and-increase-in-sprint-weekends-in-24-race-schedule',
        body: `Formula 1 has published a 24-race calendar for 2027. The season opens in Bahrain on March 12-14, after pre-season testing there on February 24-27, and ends in Abu Dhabi on December 10-12.

Sprint weekends go up from six to 10: Bahrain, Australia, Japan, Canada, Monaco, Great Britain, Italy, Brazil, Qatar and Abu Dhabi. Monaco hosts a Sprint for the first time.

Portugal (Portimao, June 18-20) and Turkey (Istanbul Park, October 1-3) return for the first time since 2021. The Dutch Grand Prix at Zandvoort is off the calendar.

Spa and Barcelona now take turns: Belgium races in odd years starting with 2027 (July 23-25), and Barcelona in even years from 2028. Spain still has a race in 2027, in Madrid on September 10-12.`,
    },
    {
        title: 'Shorter races and no three-hour cap: the 2027 rule changes',
        slug: '2027-rule-changes',
        category: 'news',
        season: 2027,
        published_at: '2026-09-21',
        source_url: 'https://www.motorsportweek.com/2026/09/21/f1-fia-2027-regulation-changes/',
        body: `The F1 Commission has approved a set of changes for 2027.

The standard race distance drops from 305 km to 290 km, which is two or three laps shorter. The cut is linked to changes in fuel flow for the 2027 power units.

Races will have a fixed hard stop time instead of the current three-hour limit, which counts any red-flag stoppages. The two-hour limit on actual racing stays.

Gearbox homologation is also dropped for 2027, and teams get more freedom to extend a free practice session that has been interrupted.`,
    },
    {
        title: 'Bearman stays at Haas, with Camara reported as his new team-mate',
        slug: 'haas-2027-line-up',
        category: 'rumor',
        season: 2027,
        published_at: '2026-11-27',
        source_url: 'https://tracksidejournal.substack.com/p/the-grid-is-now-filled-for-2027-but',
        body: `Haas's second seat was the last open spot on the 2027 grid. Oliver Bearman is staying with the team, and reports now say Rafael Camara has signed to partner him until the end of 2028.

In September Haas was still weighing up Camara, Leonardo Fornaroli, Jack Doohan and Ryo Hirakawa, and team boss Ayao Komatsu said no decision had been made.

That would leave Esteban Ocon, who called himself a free agent for 2027, without a race seat. He is widely reported to be heading to Aston Martin as reserve driver. Neither move had an official team announcement in the reports we read, so treat this as a rumor until the teams confirm it.`,
    },
    {
        title: 'Hamilton\'s Ferrari future: is 2027 his last season?',
        slug: 'hamilton-ferrari-future',
        category: 'rumor',
        season: 2027,
        published_at: '2026-11-27',
        source_url: 'https://tracksidejournal.substack.com/p/the-grid-is-now-filled-for-2027-but',
        body: `Lewis Hamilton will race for Ferrari again in 2027 after activating an extra year on his contract.

What happens after that is less clear. Reports say Hamilton holds an option to extend into 2028 if he wants to. Oliver Bearman, a Ferrari junior driver, keeps being named as a possible replacement whenever Hamilton does stop.

None of this has been confirmed by Ferrari or Hamilton.`,
    },
    {
        title: 'Alonso\'s last year? Aston Martin\'s 2028 seat is already a talking point',
        slug: 'alonso-aston-martin-2028',
        category: 'rumor',
        season: 2027,
        published_at: '2026-11-27',
        source_url: 'https://tracksidejournal.substack.com/p/the-grid-is-now-filled-for-2027-but',
        body: `Fernando Alonso has committed to Aston Martin for 2027, so the team keeps the same line-up of Alonso and Lance Stroll.

Reports suggest 2027 is likely to be Alonso's final season, which would leave one of the most attractive seats open for 2028. Nothing has been said officially about his plans beyond next year.`,
    },
];
