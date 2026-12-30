export interface StoryShort {
  id: string
  title: string
  youtubeId: string
  duration?: string
}

export interface StoryExhibit {
  label: string
  title: string
  caption: string
  source: string
  image: string
}

export type StoryBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'pullquote'; text: string; attribution?: string }
  | { type: 'caseBrief'; title: string; points: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'exhibits'; items: StoryExhibit[] }
  | { type: 'youtubeEpisode'; youtubeId: string; title: string }
  | { type: 'youtubeShorts'; items: StoryShort[] }

export interface Story {
  slug: string
  title: string
  subtitle: string
  episodeNumber: number
  publishedAt: string
  readTimeMinutes: number
  /** Named author; omit or blank to fall back to Editorial. */
  author?: string
  category: string
  tags: string[]
  heroImage: string
  heroAlt: string
  seoTitle: string
  seoDescription: string
  youtubeVideoId: string
  shorts: StoryShort[]
  blocks: StoryBlock[]
}

export const SITE_ORIGIN = 'https://yaadcourt.com' as const

export const STORIES: Story[] = [
  {
    slug: 'ep1-rural-school-bus-programme',
    title: 'Jamaica\'s $1.4 Billion Rural School Bus Programme: Bad Buy or Poor Maintenance?',
    subtitle: 'Yaad Court Episode 1 puts Jamaica\'s $1.4 billion rural school bus programme on trial. Simone Grant argues for the critics and Devon Clarke argues for the programme, while Miss Joy and Mr. Kent Blake test the breakdown figures, the nine-month maintenance gap and the disputed bus prices.',
    episodeNumber: 1,
    publishedAt: '2026-12-20',
    readTimeMinutes: 12,
    author: 'Brandon Pruitt',
    category: 'National Debate',
    tags: [
      'education',
      'transport',
      'public policy',
      'episode-1',
    ],
    heroImage: '/assets/vrpcV_dSm4w_maxresdefault.jpg',
    heroAlt: 'Yaad Court Episode 1 — Rural School Bus Programme',
    seoTitle: 'Jamaica\'s $1.4 Billion Rural School Bus Programme: Bad Buy or Poor Maintenance? | Yaad Court Episode 1',
    seoDescription: 'Yaad Court Episode 1 puts Jamaica\'s $1.4 billion rural school bus programme on trial. Simone Grant argues for the critics and Devon Clarke argues for the programme, while Miss Joy and Mr. Kent Blake test the breakdown figures, the nine-month maintenance gap and the disputed bus prices.',
    youtubeVideoId: 'vrpcV_dSm4w',
    shorts: [
      {
        id: 'short-bus',
        title: '72% Broken Down? Jamaica\'s Yellow School Bus Clash',
        youtubeId: 'TvFvB1MDBlk',
      },
    ],
    blocks: [
      {
        type: 'heading',
        text: 'The case before the court',
      },
      {
        type: 'paragraph',
        text: 'Episode 1 asks a single question: was Jamaica\'s rural school bus programme a good idea let down by poor maintenance, or a bad buy from the start?',
      },
      {
        type: 'paragraph',
        text: 'The programme launched in September 2025, using pre-owned American school buses bought for 1.4 billion dollars. By December 2026, the Transport Minister and the Gleaner had both said about half the fleet was out of service. The Opposition said up to 72 per cent of the buses had broken down, called them "ole bruck", and called on the Minister to resign.',
      },
      {
        type: 'paragraph',
        text: 'The Minister accepted the blame for what he called an unacceptable situation, but said the buses were sound and that the real problem was a maintenance contract that expired in March. He also pointed to nearly 13,000 students served, and to a 50-dollar fare, against 400 to 600 dollars a day before the programme.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant argued for the critics. Devon Clarke argued for the programme. Miss Joy, the voice of the ground, and Mr. Kent Blake, bringing the receipts, cross-examined both sides. Judge Barrington Reid presided and gave the ruling.',
      },
      {
        type: 'heading',
        text: 'Round 1: Breakdowns, safety and the fare',
      },
      {
        type: 'paragraph',
        text: '**Simone Grant, for the critics,** opened on the breakdown figures. The Opposition said up to 72 per cent of the buses had broken down by early December, and the Minister himself admitted about half the fleet was out of service. She said the buses were used American buses, and that the Opposition had warned they were old and not suited to Jamaica\'s terrain. She also noted that the Opposition Leader had called on the Minister to resign or be removed.',
      },
      {
        type: 'paragraph',
        text: '**Devon Clarke, for the programme,** started with why the buses were bought. He said the Minister\'s position is that, since launch, not one child has lost their life or suffered serious harm on a rural school bus. He pointed to the 50-dollar fare, against 400 to 600 dollars a day before. And he said the buses that are down are not defective: they need servicing, and the maintenance contract expired in March.',
      },
      {
        type: 'subheading',
        text: 'Miss Joy cross-examines Devon Clarke',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy brought the argument back to families. She asked Devon Clarke: if the buses are sound, why do parents have to go back to paying taxi fare?',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke answered that the Minister aims to have 70 to 80 of the buses needing repairs restored for back to school in January, and the rest by the end of January. He added that Cabinet has approved extending the maintenance contract.',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy pushed back on the timing, asking how long parents can manage while they wait for January.',
      },
      {
        type: 'heading',
        text: 'The nine-month maintenance gap',
      },
      {
        type: 'paragraph',
        text: 'Mr. Kent Blake turned to the timeline. The maintenance contract expired in March, and by December the gap had lasted about nine months. He asked why the gap lasted so many months, and called it an unanswered public question.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke replied that the public record does not explain the length of the gap. It does show, he said, a submission to the Public Procurement Commission for a three-year maintenance contract.',
      },
      {
        type: 'heading',
        text: 'The money: auction price against billed price',
      },
      {
        type: 'paragraph',
        text: 'Mr. Kent Blake then turned to the cost. The Opposition says some buses went at auction for as little as US$3,300 and were billed to the government for US$19,000. The Minister calls that misleading, and says US$18,000 to US$19,000 was what the supplier paid. Kent asked which figure is verified.',
      },
      {
        type: 'paragraph',
        text: 'The Opposition says it traced the vehicle numbers. The Minister says payment records and title documents back him. Simone Grant summed up the position: the public has two claims and no published reconciliation, and the Opposition wants documented answers on the money paid to El Hydro.',
      },
      {
        type: 'paragraph',
        text: 'Judge Barrington Reid noted that the price question is contested, not settled, and that nobody in the court knows what happened behind closed doors.',
      },
      {
        type: 'paragraph',
        text: 'An on-screen receipts card put the procurement cost at about $12.4 million per bus across 113 buses, before upkeep and repairs.',
      },
      {
        type: 'heading',
        text: 'Age, mileage and the condition of the buses',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy cross-examined Simone Grant on the "ole bruk" claim. She pointed out that the Minister said the highest mileage after the first year is 36,600 miles, and asked Simone to explain.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant answered that mileage is not the same as age. She recalled that the Opposition asked whether anyone would buy a 15-year-old used car with 130,000 miles on it, and said the condition of each bus before it arrived has not been published.',
      },
      {
        type: 'heading',
        text: 'Cost, fleet size and results',
      },
      {
        type: 'paragraph',
        text: 'Mr. Kent Blake noted that the Gleaner reports the total cost could reach 2.5 billion dollars with operating expenses. He also noted that reports give the fleet as 110 buses and as 113, and asked which is it.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke said the Minister calls the 1.4 billion dollars absolute value for money, and cites an 80 per cent rise in attendance at participating schools. He added that the Government plans 100 brand-new buses for phase two.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant replied that the same Minister calls the operational situation unacceptable. Both statements, she said, are on the record, and she asked the court to weigh them together.',
      },
      {
        type: 'heading',
        text: 'Closing statements',
      },
      {
        type: 'pullquote',
        text: 'Half a fleet or more sitting idle, parents paying taxi fare again, and price questions unanswered. That is the critics\' case.',
        attribution: 'Simone Grant, for the critics',
      },
      {
        type: 'pullquote',
        text: 'Safe rides, cheaper fares, thousands of students served, and a Minister who took the blame and promised a fix by January. That is the programme\'s case.',
        attribution: 'Devon Clarke, for the programme',
      },
      {
        type: 'heading',
        text: 'The ruling',
      },
      {
        type: 'paragraph',
        text: 'Judge Barrington Reid said the ruling was only about the arguments, not the people. On the evidence, he said the critics\' case holds up better on how the programme is running: about half the fleet down, and the Minister himself calling the situation unacceptable. But the programme\'s case holds up better on why it exists: safer, cheaper rides for thousands of students.',
      },
      {
        type: 'paragraph',
        text: 'He named the big unanswered question: why did the maintenance gap last from March to December?',
      },
      {
        type: 'paragraph',
        text: 'He then put the verdict to the audience: should the Minister be judged on the buses parked, or on the children the programme got to school safely?',
      },
      {
        type: 'heading',
        text: 'Key figures from the hearing',
      },
      {
        type: 'table',
        headers: [
          'Figure',
          'What the hearing said',
        ],
        rows: [
          [
            '1.4 billion dollars',
            'Procurement cost of the pre-owned American school buses',
          ],
          [
            'September 2025',
            'Programme launch',
          ],
          [
            'About half the fleet',
            'Out of service, per the Transport Minister and the Gleaner',
          ],
          [
            'Up to 72 per cent',
            'Broken down, per the Opposition',
          ],
          [
            'Nearly 13,000',
            'Students served, per the Minister',
          ],
          [
            '$50',
            'Fare, against $400 to $600 a day before',
          ],
          [
            'March',
            'Month the maintenance contract expired',
          ],
          [
            'January',
            'Target for repairs, with 70 to 80 buses needing repairs restored for back to school',
          ],
          [
            'US$3,300',
            'Auction price for some buses, per the Opposition',
          ],
          [
            'US$19,000',
            'Amount the Opposition says those buses were billed to the government for',
          ],
          [
            'US$18,000–19,000',
            'What the supplier paid, per the Minister',
          ],
          [
            '36,600 miles',
            'Highest mileage after the first year, per the Minister',
          ],
          [
            '2.5 billion dollars',
            'Possible total cost with operating expenses, per the Gleaner',
          ],
          [
            '110 and 113',
            'Fleet sizes given in different reports',
          ],
          [
            '80 per cent',
            'Rise in attendance at participating schools, cited by the Minister',
          ],
          [
            '100',
            'Brand-new buses planned for phase two',
          ],
        ],
      },
      {
        type: 'exhibits',
        items: [
          {
            label: 'EXHIBIT A',
            title: 'September 2025 Launch',
            caption: '113 rural school buses, a $1.4B total procurement cost, and a $50 fare, down from $400–600.',
            source: 'Yaad Court graphic. Figures as stated in the Episode 1 opening: launch in September 2025, pre-owned American school buses bought for 1.4 billion dollars, and the Minister\'s 50-dollar fare against 400 to 600 dollars a day before.',
            image: '/assets/exhibits/ep1/ep1_exhibit_september_2025_rollout.jpg',
          },
          {
            label: 'EXHIBIT B',
            title: 'Half the Fleet Parked?',
            caption: 'About 50 per cent of the fleet out of service, per the Minister and the Gleaner; up to 72 per cent, per the Opposition.',
            source: 'Yaad Court graphic, citing the Transport Minister, the Gleaner and the Opposition as presented in the hearing.',
            image: '/assets/exhibits/ep1/ep1_exhibit_half_the_fleet_parked.jpg',
          },
          {
            label: 'EXHIBIT C',
            title: 'Timeline · 2026 Maintenance Gap — The 9-Month Gap',
            caption: 'The maintenance contract expired in March. By December, the gap without a contract had run about nine months.',
            source: 'Yaad Court timeline graphic, based on the hearing record that the maintenance contract expired in March.',
            image: '/assets/exhibits/ep1/ep1_exhibit_nine_month_gap.jpg',
          },
          {
            label: 'EXHIBIT F',
            title: 'The Receipts — $12.4M Per Bus',
            caption: '113 buses, before upkeep and repairs.',
            source: 'Yaad Court graphic. The per-bus figure reflects the 1.4 billion dollar procurement cost spread across 113 buses.',
            image: '/assets/exhibits/ep1/ep1_exhibit_12_4m_per_bus.jpg',
          },
          {
            label: 'EXHIBIT I',
            title: 'Rural Students — Thousands Saved',
            caption: '86 routes, dedicated yellow school buses.',
            source: 'Yaad Court graphic presenting the programme\'s reach, as argued for the programme.',
            image: '/assets/exhibits/ep1/ep1_exhibit_thousands_saved.jpg',
          },
          {
            label: 'EXHIBIT J',
            title: 'Student Safety — Zero Serious Harm',
            caption: '$50 fare. The card also reads "12,000 students · 514 schools", while the spoken opening says nearly 13,000 students served.',
            source: 'Yaad Court graphic, based on the Minister\'s statement that, since launch, not one child has lost their life or suffered serious harm on a rural school bus.',
            image: '/assets/exhibits/ep1/ep1_exhibit_zero_serious_harm.jpg',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Watch the full cut',
      },
      {
        type: 'youtubeEpisode',
        youtubeId: 'vrpcV_dSm4w',
        title: 'Jamaica\'s $1.4 Billion Rural School Bus Programme: Bad Buy or Poor Maintenance?',
      },
      {
        type: 'heading',
        text: 'Verified Short from the case',
      },
      {
        type: 'youtubeShorts',
        items: [
          {
            id: 'short-bus',
            title: '72% Broken Down? Jamaica\'s Yellow School Bus Clash',
            youtubeId: 'TvFvB1MDBlk',
          },
        ],
      },
    ],
  },
  {
    slug: 'ep2-cham-im-done-protest-or-line-too-far',
    title: 'Cham\'s "I\'m Done": Protest Song or Line Too Far?',
    subtitle: 'Yaad Court Episode 2 examines the debate over Cham\'s "I\'m Done" and its closing line, "mek dem hear we gun". Simone Grant argues for accountability and Devon Clarke argues for artistic freedom, across five rounds on protest, the wider dancehall record, movies versus music, responsibility, and lessons from rock, rap and drill.',
    episodeNumber: 2,
    publishedAt: '2026-12-24',
    readTimeMinutes: 16,
    author: 'Brandon Pruitt',
    category: 'National Debate',
    tags: [
      'dancehall',
      'culture',
      'free speech',
      'episode-2',
    ],
    heroImage: '/assets/ozKXCUQBck4_maxresdefault.jpg',
    heroAlt: 'Yaad Court Episode 2 — Cham\'s I\'m Done debate',
    seoTitle: 'Cham\'s "I\'m Done": Protest Song or Line Too Far? | Yaad Court Episode 2',
    seoDescription: 'Yaad Court Episode 2 examines the debate over Cham\'s "I\'m Done" and its closing line, "mek dem hear we gun". Simone Grant argues for accountability and Devon Clarke argues for artistic freedom, across five rounds on protest, the wider dancehall record, movies versus music, responsibility, and lessons from rock, rap and drill.',
    youtubeVideoId: 'ozKXCUQBck4',
    shorts: [],
    blocks: [
      {
        type: 'heading',
        text: 'The case before the court',
      },
      {
        type: 'paragraph',
        text: 'Cham began his career in the early 1990s as Baby Cham, and has performed as Cham since 2005. On 18 December 2026, he posted a clip on Instagram called "I\'m Done". It ends: "mek dem hear we gun". Some heard a threat. Others heard protest.',
      },
      {
        type: 'paragraph',
        text: 'On 20 December 2026, Cham responded, denying that he had called for violence. On 22 December 2026, he said the song is about poor people\'s voices being heard.',
      },
      {
        type: 'paragraph',
        text: 'The case brief set the clip in a longer tradition. Jamaican music has long been a voice for the people, from Delroy Wilson\'s "Better Must Come" to Bounty Killer\'s "Fed Up". Gun lyrics have drawn their own response: in 2009, and again in 2022, the Broadcasting Commission moved against songs glorifying guns. In March 2021, Prime Minister Andrew Holness said artistes have "a duty to the children who are listening to you". Cham hit back that same year: "the music is a mirror of society".',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant argued for accountability. Devon Clarke argued for artistic freedom. Miss Joy and Mr. Kent Blake cross-examined both sides, and Judge Barrington Reid weighed the arguments.',
      },
      {
        type: 'paragraph',
        text: 'Exhibit A played part of the clip: the slap line, "How dem wuda pree it if a man slap weh anju", a DJ scratch, and the ending line, "If dem nah hear we cries, then mek dem hear we gun, hear we gun".',
      },
      {
        type: 'heading',
        text: 'Round 1: The clip and the line',
      },
      {
        type: 'paragraph',
        text: '**Simone Grant** opened on the ending: a gun, in a protest aimed at government. She said it sounds like a threat. She pointed to the timing: 475 murders up to 8 December 2026, 26 per cent fewer than in 2025, the lowest in 30 years. This, she said, is no time to bring the gun back into the chorus.',
      },
      {
        type: 'paragraph',
        text: '**Devon Clarke** asked the court to consider context. He said Cham\'s earlier songs, "Desperate Measures", "Ghetto Pledge" and "Conscience", show a performer who speaks to government on behalf of the people. He quoted Cham\'s 20 December 2026 response denying that he had called for violence. He also quoted Bounty Killer, who in a video posted on Sunday 20 December 2026 defended the song as social commentary with a provoking line, and described the gun line as a scenario rather than a call to act.',
      },
      {
        type: 'subheading',
        text: 'Cross-examination',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy told Devon Clarke she heard him, but the people hear "gun". People can criticise the government, she said, but asked why the gun has to come into it.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke answered that dancehall speaks the language of the street, and that the gun line is the anger of people who feel unheard, not an instruction.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant said anger is not the issue: criticise the government, but keep the gun out of it.',
      },
      {
        type: 'paragraph',
        text: 'Mr. Kent Blake brought the receipts. On 21 December 2026, RJR News reported that State Minister Juliet Cuthbert-Flynn criticised the song and asked Cham to clarify the line. As of 22 December 2026, Kent said, he found no charge and no police investigation on the record for this clip.',
      },
      {
        type: 'heading',
        text: 'Round 2: The wider dancehall record',
      },
      {
        type: 'paragraph',
        text: '**Devon Clarke** said artistes have been blamed before. In 2021, Vybz Kartel asked why the music doesn\'t influence listeners to kill, noting that teachers, lawyers and doctors listen too. The real problem, Kartel said, is lack of education and lack of opportunities, not dancehall or hip hop. Cham said that same year that the music is a mirror of society.',
      },
      {
        type: 'paragraph',
        text: '**Simone Grant** said the country has acted before. In 2009, the Broadcasting Commission halted any song which promotes or glorifies the use of guns. In 2022 it banned music glorifying the illegal or harmful use of guns. And in 2025, KipRich was charged over a song police said endorsed criminal activity.',
      },
      {
        type: 'paragraph',
        text: 'Mr. Kent Blake added the outcome: in November 2025, the Gleaner reported the prosecution withdrew the case because the Crown had no voice recognition machine for the evidence, and the judge formally freed him. Charged, yes. Convicted, no.',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy asked where the line is, if radio cannot play gun tunes but the court freed the man.',
      },
      {
        type: 'paragraph',
        text: 'Kent explained that Section 18A of the anti-gang law covers a song or other musical arrangement that promotes the killing of, or other serious act of violence against, any other person. A lawyer told the Observer there is a constitutional right to freedom of expression which has to be preserved, but drew a line between outlining reality and calling for a group of people to be killed.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke cited Professor Donna Hope, who said in November 2026 that artistes are Jamaican citizens and have the right to comment, criticise or speak on issues affecting Jamaica, politically or otherwise.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant said rights come with responsibility. In 2021 the Prime Minister told artistes that though they have the protection of the constitution to sing about it, they also have a duty to the children who are listening. Even Bounty Killer later called some of his violent lyrics a mistake.',
      },
      {
        type: 'heading',
        text: 'Round 3: Movies vs. music',
      },
      {
        type: 'paragraph',
        text: '**Devon Clarke** said Jamaicans grew up on violent movies. Member of Parliament Hugh Graham wrote in the Observer in 2021, asking why dancehall music is chastised and not other forms of content that showcase and sensationalise violence to an even greater extent. Bounty Killer named the movies among the influences and said all of us are to be blamed.',
      },
      {
        type: 'paragraph',
        text: '**Simone Grant** said there is a difference. Action movies use invented characters, not real people. A movie villain is fiction. A protest song aimed at a real, elected government, she argued, can be read as real-world incitement.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke answered that the artiste can be seen as an actor. In January 2025, Vybz Kartel told Grammy.com to let the artist be the artist, like letting an actor star in a movie as a gangster, a policeman or a preacher.',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy said a movie ends and people go home, but young people play a song again and again, and dancehall talks about the street and politicians. She asked whether that is different.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke said it can feel different, but a dancehall promoter told the Gleaner that people hearing hard songs in America and London are not going out and doing crime.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant said reach is the point. The Broadcasting Commission said songs glorifying illegal activity could further normalise criminality among vulnerable and impressionable youth. Repetition, rhythm, and a voice the youth look up to, she said, are influence.',
      },
      {
        type: 'paragraph',
        text: 'Mr. Kent Blake noted that a 2022 RJRGLEANER poll found 82 per cent of Jamaicans believed there is a connection between dancehall and crime, but Professor Donna Hope called the question leading.',
      },
      {
        type: 'heading',
        text: 'Round 4: Lyric liability and who\'s responsible',
      },
      {
        type: 'paragraph',
        text: '**Simone Grant** said artistes know their power. Mr. Vegas said in 2021 that dancehall is influential, putting images in young people\'s minds. The Prime Minister said artistes have a duty to place it in context. On this clip, Mr. Vegas called the snippet "outdated" and accused Cham of encouraging tribal political hostility.',
      },
      {
        type: 'paragraph',
        text: '**Devon Clarke** said the person who acts is responsible for the act. He quoted Kartel: crime does not really stem from the artiste, but from the social and economic living conditions of the people and the political culture of Jamaica. In November 2025, Kartel said the system created that reality for ghetto youth.',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy asked both sides to talk about the children. When a youth hears a gun lyric every day, she asked, who should answer: the artiste who sings it, or the parents who are supposed to raise the child?',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant said both. Parents must guide, but artistes choose what goes into a child\'s ear.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke said parents first. At a Child Month forum in 2022, a sixth-former said one of the problems is that parents are not filtering what their children listen to.',
      },
      {
        type: 'paragraph',
        text: 'Mr. Kent Blake said the law punishes lyrics that promote killing or serious violence; it does not make a singer guilty of someone else\'s crime. Cham points to parenting, and Bounty Killer says all of us are to be blamed.',
      },
      {
        type: 'heading',
        text: 'Round 5: Lessons from other genres',
      },
      {
        type: 'paragraph',
        text: '**Devon Clarke** said dancehall is not the first music put in the dock. On 19 September 1985, rock lyrics went before a United States Senate hearing, and warning labels followed. In 1989, the FBI wrote to N.W.A\'s distributor that its song encouraged violence against and disrespect for law enforcement. Each time, he said, the music survived the accusation.',
      },
      {
        type: 'paragraph',
        text: '**Simone Grant** said each time, the worry was real. In London, police asked YouTube to remove drill videos, and by June 2019 one hundred and thirty had been removed. One detective said he saw a direct correlation between drill videos which glorified violence and shootings and stabbings on the streets.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke said the courts have pushed back. In August 1990, a Nevada judge threw out the claim that Judas Priest\'s music drove two young men to shoot themselves, because the families failed to prove the messages were a cause. Two months later, a Florida jury acquitted the members of a Miami rap group charged with obscenity. And in 2022, California passed a law requiring judges to weigh unfair prejudice before creative expression, including rap lyrics, is used as evidence.',
      },
      {
        type: 'paragraph',
        text: 'Mr. Kent Blake said California did not ban lyrics from court. It added factors judges must consider, including that their value as a truthful narrative is minimal unless the expression is tied closely to the charged crime. Britain\'s Crown Prosecution Service, in guidance dated 17 December 2026, says musical expression will not generally be relevant or admissible evidence, but may be used where there is a clear connection to the case.',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy asked whether foreign cases fit Jamaica, a small island where people can hear a song anywhere, and where violence and politics mix.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant said Judas Priest was about hidden messages in heavy metal, not a gun line critics read as aimed at government. She quoted Kartel: "The violence came with politics." And in 2022, Jamaica\'s murder rate was above 50 per 100,000. A small island, she said, feels a gun lyric differently.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke pointed to defenders overseas. Civil liberties groups Index on Censorship and Liberty were appalled by London\'s drill restrictions. Krept and Konan petitioned that nobody in a free society should be imprisoned for words. At the 1985 Senate hearing, Frank Zappa compared restricting sales over lyrics to trying to cure dandruff by cutting off someone\'s head.',
      },
      {
        type: 'heading',
        text: 'Closing statements',
      },
      {
        type: 'pullquote',
        text: 'Protest is a right. The gun is a choice.',
        attribution: 'Simone Grant, for accountability',
      },
      {
        type: 'pullquote',
        text: 'A protest song in dancehall\'s tradition of speaking for the poor, from an artiste who denies calling for violence.',
        attribution: 'Devon Clarke, for artistic freedom',
      },
      {
        type: 'heading',
        text: 'The court\'s closing presentation',
      },
      {
        type: 'paragraph',
        text: 'Judge Barrington Reid said the presentation was only about the arguments, not the people.',
      },
      {
        type: 'paragraph',
        text: 'On the clip, one side hears a gun in a protest aimed at government. The other hears the anger of people who feel unheard, from an artiste who denies calling for violence.',
      },
      {
        type: 'paragraph',
        text: 'On the wider record, gun lyrics were restricted on the airwaves twice, and artistes have a duty to the children listening. Yet artistes may criticise government, and dancehall mirrors society.',
      },
      {
        type: 'paragraph',
        text: 'On movies versus music, one side says a film villain is fiction while a protest song names real people. The other says actors play gangsters unblamed.',
      },
      {
        type: 'paragraph',
        text: 'On responsibility, Kartel, Cham and Bounty Killer trace violence to poverty, politics and society, and the question of who is raising the children runs through it all.',
      },
      {
        type: 'paragraph',
        text: 'From other genres, rock, rap and drill were accused before dancehall, and a Nevada court refused to blame Judas Priest for a listener\'s act. Yet London police tied drill videos to real stabbings, and Jamaica\'s own history of violence gives the local worry weight.',
      },
      {
        type: 'paragraph',
        text: 'The court stood here: protest, yes, loudly, sharply, even angrily. But when protest reaches for the gun, it risks being heard as a threat. Responsibility is shared. Artistes answer for the message, listeners for the act, parents for the home, and leaders for the conditions.',
      },
      {
        type: 'paragraph',
        text: 'The Judge left one question for another day: are musicians responsible for raising our kids?',
      },
      {
        type: 'exhibits',
        items: [
          {
            label: 'EXHIBIT B',
            title: 'CHAM · "I\'M DONE" · INSTAGRAM · 18 DEC 2026',
            caption: 'Caption as reported: "Poor People Dying But Not From A Disease".',
            source: 'Reported caption recorded in the Episode 2 research dossier. Background photo: Pelpa Time Production / Wikimedia Commons, CC BY 3.0, https://commons.wikimedia.org/wiki/File:Bounty_Killer_and_Baby_Cham_performing_2025.jpg. Cham photo: Pelpa Time Production / Wikimedia Commons, CC BY 3.0, https://commons.wikimedia.org/wiki/File:Baby_Cham_2025.jpg.',
            image: '/assets/exhibits/ep2/exhibit_B_title.jpg',
          },
          {
            label: 'EXHIBIT E',
            title: '475 murders, 1 January–8 December 2026',
            caption: '157 fewer, a 26 per cent reduction, the lowest in 30 years.',
            source: 'Jamaica Information Service, 12 December 2026, https://jis.gov.jm/lowest-murder-rate-in-30-years/. Background: BZ3RK (WIKIVOYAGE) / Wikimedia Commons, CC BY-SA 3.0.',
            image: '/assets/exhibits/ep2/exhibit_E_murders.jpg',
          },
          {
            label: 'EXHIBIT H',
            title: 'Cham, 2021',
            caption: '"the music is a mirror of society".',
            source: 'CNW news report, 5 April 2021. Photo: Pelpa Time Production / Wikimedia Commons, CC BY 3.0, https://commons.wikimedia.org/wiki/File:Baby_Cham_2025.jpg.',
            image: '/assets/exhibits/ep2/exhibit_H_cham_2021.jpg',
          },
          {
            label: 'EXHIBIT K',
            title: '2009 directive',
            caption: 'Halt songs which promote or glorify the use of guns or other offensive weapons.',
            source: 'Jamaica Information Service, 20 February 2009, https://jis.gov.jm/broadcasting-commission-brings-soca-and-gun-lyrics-under-control/. Radio studio photo: Infrogmation of New Orleans / Wikimedia Commons, CC BY 2.0. Jamaica coat of arms: William Sancroft, public domain.',
            image: '/assets/exhibits/ep2/exhibit_K_2009.jpg',
          },
          {
            label: 'EXHIBIT L',
            title: '2022 ban',
            caption: 'Ban on music glorifying the illegal or harmful use of guns.',
            source: 'Jamaica Gleaner, 11 October 2022, https://jamaica-gleaner.com/article/news/20221011/broadcasting-commission-bans-playing-scamming-molly-and-gun-music. Radio studio photo: Infrogmation of New Orleans / Wikimedia Commons, CC BY 2.0.',
            image: '/assets/exhibits/ep2/exhibit_L_2022.jpg',
          },
          {
            label: 'EXHIBIT Z12',
            title: 'Bounty Killer, video posted 20 December 2026',
            caption: '"This song is not a gunman song. It\'s a social commentary song with some provoking line."',
            source: 'DancehallMag, 22 December 2026. Photo: Stefan Klauke / Wikimedia Commons, CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:BountyKiller.jpg.',
            image: '/assets/exhibits/ep2/exhibit_Z12_bounty_defends.jpg',
          },
          {
            label: 'EXHIBIT Z14',
            title: 'Cham · 22 Dec 2026',
            caption: 'The song is about poor people\'s voices being heard.',
            source: 'DancehallMag, 22 December 2026, https://www.dancehallmag.com/2026/12/22/news/baby-cham-says-new-song-im-done-is-about-poor-peoples-voices-not-the-prime-minister.html. Photo: Pelpa Time Production / Wikimedia Commons, CC BY 3.0. Background: BZ3RK (WIKIVOYAGE) / Wikimedia Commons, CC BY-SA 3.0.',
            image: '/assets/exhibits/ep2/exhibit_Z14_cham_22dec.jpg',
          },
          {
            label: 'EXHIBIT Z15',
            title: 'State Minister · 21 Dec 2026',
            caption: 'State Minister criticised the song and asked Cham to clarify. No charge, no police investigation found, 22 December 2026.',
            source: 'RJR News, 21 December 2026, https://radiojamaicanewsonline.com/local/state-minister-criticises-dancehall-artiste-cham-for-controversial-song. Photo of Juliet Cuthbert-Flynn: Kw 162004 / Wikimedia Commons, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Juliet_Cuthbert_-_Flynn_3.jpg.',
            image: '/assets/exhibits/ep2/exhibit_Z15_state_minister.jpg',
          },
          {
            label: 'EXHIBIT Z9',
            title: 'Judas Priest, 24 August 1990',
            caption: 'A Nevada judge rejected the claim that the music caused two young men to shoot themselves.',
            source: 'Los Angeles Times, 25 August 1990; UPI, 24 August 1990. Photo: Fernando Catalina Landa / Wikimedia Commons, CC BY 2.0, https://commons.wikimedia.org/wiki/File:Judas_Priest_K.K._Downing_Glenn_Tipton,_1984.jpg.',
            image: '/assets/exhibits/ep2/exhibit_Z9_judas_priest.jpg',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Watch the full cut',
      },
      {
        type: 'youtubeEpisode',
        youtubeId: 'ozKXCUQBck4',
        title: 'Cham\'s "I\'m Done": Protest Song or Line Too Far?',
      },
    ],
  },
  {
    slug: 'ep3-police-killings-safer-jamaica',
    title: '271 Killed by Police — Is This Really a Safer Jamaica?',
    subtitle: 'Yaad Court Episode 3 asks whether Jamaica is really safer. Murders are on pace for their lowest total since 1989, while 271 people were killed by the security forces by 21 December 2026. Simone Grant argues Jamaica is measurably safer and Devon Clarke argues accountability is missing, while Miss Joy and Mr. Kent Blake test the numbers, the planned operations and the missing body-camera footage.',
    episodeNumber: 3,
    publishedAt: '2026-12-27',
    readTimeMinutes: 20,
    author: 'Brandon Pruitt',
    category: 'National Debate',
    tags: [
      'police',
      'body cameras',
      'crime',
      'accountability',
      'episode-3',
    ],
    heroImage: '/assets/gSf7p-2vXdM_maxresdefault.jpg',
    heroAlt: 'Yaad Court Episode 3 — 271 Killed by Police',
    seoTitle: '271 Killed by Police — Is This Really a Safer Jamaica? | Yaad Court Episode 3',
    seoDescription: 'Yaad Court Episode 3 asks whether Jamaica is really safer. Murders are on pace for their lowest total since 1989, while 271 people were killed by the security forces by 21 December 2026. Simone Grant argues Jamaica is measurably safer and Devon Clarke argues accountability is missing, while Miss Joy and Mr. Kent Blake test the numbers, the planned operations and the missing body-camera footage.',
    youtubeVideoId: 'gSf7p-2vXdM',
    shorts: [
      {
        id: 'short-ep3-drama',
        title: 'Watch What Happens During a Police Confrontation (No Cameras)',
        youtubeId: 'XLsqSJsLLC8',
      },
      {
        id: 'short-ic-s01',
        title: 'How Police Body Cameras Actually Work',
        youtubeId: 'vwX5PrSJ5tk',
      },
    ],
    blocks: [
      {
        type: 'heading',
        text: 'The case before the court',
      },
      {
        type: 'paragraph',
        text: 'Episode 3 asks a single question: is this really a safer Jamaica, or is the country trading one fear for another?',
      },
      {
        type: 'paragraph',
        text: 'The case brief set out the murder record. Jamaica has lived with high murder numbers for decades. In 2017, 1,647 people were murdered. In 2024, the number was 1,141. In 2025, it fell to 673, the lowest in three decades. In 2026, the fall continued: as at 12 December 2026, 478 murders. November 2026 recorded 24.',
      },
      {
        type: 'paragraph',
        text: 'Police fatal shootings went the other way in 2025. INDECOM recorded 311, the highest since 2010, and about 65 per cent more than the 189 in 2024. By 21 December 2026, the number was 271, down 10 per cent on the same period of 2025.',
      },
      {
        type: 'paragraph',
        text: 'The body-camera debate is not settled. In April 2026, the Minister of National Security, Dr Horace Chang, called the idea that police must wear a camera on a planned operation "a crazy idea". INDECOM has repeatedly noted that cameras were absent from fatal operations.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant argued that Jamaica is measurably safer. Devon Clarke argued that accountability is missing. Miss Joy, the voice of the ground, and Mr. Kent Blake, bringing the receipts, cross-examined both sides. Judge Barrington Reid presided and gave the court\'s presentation.',
      },
      {
        type: 'paragraph',
        text: 'Exhibit A showed 478 murders from 1 January to 12 December 2026, a 25 per cent reduction on the same period of 2025.',
      },
      {
        type: 'heading',
        text: 'Round 1: The numbers — a safer Jamaica?',
      },
      {
        type: 'paragraph',
        text: 'Judge Barrington Reid opened the round: murders are heading below 500 for the first time since 1989. Does that mean Jamaica is safer?',
      },
      {
        type: 'paragraph',
        text: '**Simone Grant, for a safer Jamaica,** pointed to Exhibit A. There were 478 murders from 1 January to 12 December 2026, 25 per cent fewer than the same period of 2025. On 22 December 2026, the Associated Press said Jamaica is on pace to finish below 500 for the first time since 1989. Robberies are down nearly 31 per cent, and shootings are down 29 per cent. "That is not a talking point," she said. "That is fewer families burying their children."',
      },
      {
        type: 'paragraph',
        text: '**Devon Clarke, for accountability,** asked: "safer — from whom?" INDECOM says 271 people were killed by the security forces from 1 January to 21 December 2026. That is down 10 per cent from 2025, he said, but still far above the 189 killed in all of 2024, and more than double the 127 in 2021. "If the murder count falls while the police kill at that level, is that safety — or a different kind of fear?"',
      },
      {
        type: 'subheading',
        text: 'Mr. Kent Blake brings the receipts',
      },
      {
        type: 'paragraph',
        text: 'Mr. Kent Blake said the spike came in 2025: 311 people killed by the security forces, the highest since 2010. In 2026 the number is falling: 271 by 21 December 2026, against 304 in the same period of 2025. Both things are on the record, he said: lower than 2025, and still well above 2024.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant quoted Minister Chang, who told Parliament on 7 October 2026: "as the homicide rate gets lower, the likelihood is that fatal shootings [by the police] will go lower." The 2026 figures, she said, show it moving that way, with murders down and police fatal shootings down 10 per cent.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke replied: "Down from a record, Miss Grant, is not low." On 6 October 2026, Opposition spokesman Fitz Jackson told Parliament that 231 deaths at the hands of the security forces were "more than 50 per cent of the murders reported by criminals." "Every one of those lives counts too," Devon Clarke said.',
      },
      {
        type: 'subheading',
        text: 'Miss Joy cross-examines both sides',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy said: "Mi hear di two a unu. Murder down — good. But two hundred and seventy-one dead by di police hand — dat is not a small number. So tell mi straight: who decide when a country safe?"',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant answered that the families in communities where murders dropped 25 per cent and shootings fell 29 per cent decide that, "every night they sleep without gunfire."',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke answered that every Jamaican decides, "including the two hundred and seventy-one families who lost someone to the security forces." Real safety, he said, means safety from gunmen and accountability from the state.',
      },
      {
        type: 'heading',
        text: 'Round 2: Police fatal shootings — circumstance or choice?',
      },
      {
        type: 'paragraph',
        text: 'Judge Barrington Reid asked whether police killings are the result of armed confrontations, or of how operations are run.',
      },
      {
        type: 'paragraph',
        text: '**Devon Clarke** cited INDECOM\'s own report: planned police operations — raids, search warrants, ambushes, where the police choose the time and the place — accounted for approximately 50 per cent of fatalities in 2025. In INDECOM\'s study of 2022 to 2024, 34 per cent of those operations had accounts that conflicted with the police version, and 29 per cent had no search warrant. "If the police plan the encounter," he said, "the public is entitled to ask how it ended in a death."',
      },
      {
        type: 'paragraph',
        text: '**Simone Grant** quoted Minister Chang on 7 October 2026: "the police are on the road, [if] their lives are at risk then they have to respond." He pointed to a Mount Salem gunman who, on 9 September 2026, shot three officers and was fatally shot. And in October 2026, Corporal Trevoy Shaw and Constable Devoney Rose were killed in an operation in Sligoville. "Police officers are not walking into empty rooms," she said.',
      },
      {
        type: 'subheading',
        text: 'Mr. Kent Blake brings the receipts from INDECOM',
      },
      {
        type: 'paragraph',
        text: 'On 14 September 2026, INDECOM reported that multiple-fatality incidents had killed 67 people in 2026, already more than the 62 in all of 2025. On 9 December 2026, INDECOM said that on 8 December 2026 on the Mandela Highway, an off-duty officer shot 36-year-old Sinclair Lowthan, and "No firearm was recovered." Mr. Kent Blake also read INDECOM\'s own caution, from the same September release: "the number of deaths, by itself, does not establish that lawful or unlawful conduct has occurred in any individual case."',
      },
      {
        type: 'paragraph',
        text: 'Mr. Kent Blake then asked Devon Clarke whether he meant every death in a planned operation, or only the ones where the accounts conflict. Devon Clarke said he meant only the ones where the accounts conflicted, and repeated INDECOM\'s finding that 34 per cent of the planned operations it studied from 2022 to 2024 had accounts that conflicted with the police version. "Where the accounts conflict, the public needs independent evidence," he said.',
      },
      {
        type: 'subheading',
        text: 'The guns, and two accounts in Callaloo Mews',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant pointed to the guns. On 19 December 2026, the police said 32 illegal firearms seized after fatal confrontations were linked to 83 earlier crimes, including 44 murder incidents with 66 deaths.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke replied that those 32 guns were out of 186 recovered after fatal shootings between 1 January and 24 November 2026, and that testing of the rest was still going on. "A ballistic match shows where a gun has been — not who was holding it," he said. On 20 December 2026, in Callaloo Mews, police said Patrick Shane Millwood confronted them with a firearm. His mother, who said she was home, disputed the police account. "Without footage, who settles it?" he asked.',
      },
      {
        type: 'subheading',
        text: 'Miss Joy cross-examines both sides',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy said: "Two story, one dead man. Di police seh one ting, di family seh anodda. So who wi fi believe, when nobody else see?"',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke answered that nobody should have to take anyone\'s word for it, and that independent body-camera footage and timely INDECOM investigations are the way to settle two conflicting stories.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant answered that the public can look to the forensic evidence, the ballistic matches and the courts, and that when officers break the law, INDECOM charges them and the courts hold them to account.',
      },
      {
        type: 'subheading',
        text: 'Audience question',
      },
      {
        type: 'paragraph',
        text: 'An audience member asked Devon Clarke: "the police say these men had guns. If a gunman shoots at an officer first, what do you expect the officer to do?"',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke answered: "Defend himself — nobody here says otherwise. The question is what happens afterwards." When an officer\'s life is in danger, he said, the officer must respond. But when the police plan the operation, choose the hour and pick the door, the public has a right to independent evidence of what happened. That, he said, is why the cameras matter.',
      },
      {
        type: 'subheading',
        text: 'Dramatisation: Watch what happens when an armed confrontation erupts',
      },
      {
        type: 'paragraph',
        text: 'After the first audience question, and before Round 3, the episode plays its dramatisation segment, "Watch what happens when an armed confrontation erupts." It is a composite scene: it does not depict any real incident, person, victim or place, and it takes no side.',
      },
      {
        type: 'paragraph',
        text: 'The narration sets out December 2026 police ballistics data: 186 firearms recovered in fatal confrontations from 1 January to 24 November 2026, and the first 32 tested, 17 per cent, already linked to 83 earlier crimes, including 44 murder incidents and 66 deaths. It then contrasts that with a scene where no weapon was drawn. Constable Collis "Chucky" Brown, convicted in November 2018 of three murders, admitted a Clarendon squad would bring guns and plant them. Corporal Elaine Stewart was convicted in July 2025 of manslaughter and perverting the course of justice for ordering the Mario Deane crime scene cleaned. Former constable Patrick Walters was sentenced in October 2026 to 22 and a half years for manslaughter and a firearm felony over the shooting of 20-year-old D\'Jonnay Graham.',
      },
      {
        type: 'paragraph',
        text: 'The narration adds that INDECOM recorded more than 269 fatal shootings by the security forces in 2026 as of 18 December, against 186 firearms recovered through 24 November, and that 82 officers were charged across 2024 to 2026, with 43 fatal shooting matters before the courts. There is no official verified percentage separating genuine confrontations from unlawful killings, it says, which is why body cameras and independent evidence matter.',
      },
      {
        type: 'heading',
        text: 'Info Corner: How body-worn cameras really work',
      },
      {
        type: 'paragraph',
        text: 'Between Round 2 and Round 3, the episode\'s Info Corner explained how body-worn cameras work.',
      },
      {
        type: 'paragraph',
        text: 'On standby, the Axon Body 3, the model Jamaica received in January 2026, buffers the previous 30 seconds by default, without sound, and saves them once recording starts. A full charge lasts about 12 hours. Back at the station, a dock charges the camera and uploads the footage to secure storage. In a 2022 U.S. Justice Department survey, agencies named storage and infrastructure a top challenge, and every file needs an audit trail of who opened, copied or changed it.',
      },
      {
        type: 'paragraph',
        text: 'Jamaica is rolling out in stages. In May 2026, Prime Minister Holness said about 1,000 cameras were deployed, citing training, broadband, secure storage and evidence management. By December 2026, police were reported to have 1,750, toward 4,000. Yet INDECOM says no body-worn cameras were used in five fatal shootings that killed 11 men in 24 hours in June 2026.',
      },
      {
        type: 'paragraph',
        text: 'London issued body cameras to over 22,000 officers from 2016, with footage uploaded automatically to a secure server and deleted after 30 days unless needed as evidence. By 2016, 47 per cent of U.S. state and local police agencies had body cameras; 77 per cent without them cited storage and disposal costs. Trinidad and Tobago bought 1,192 body cameras from 2021 to 2023; by September 2026, its commissioner said just over 100 worked. The Info Corner\'s conclusion: cameras alone are not enough. Footage must be recorded, stored and independently reviewable.',
      },
      {
        type: 'heading',
        text: 'Round 3: Body cameras — "a crazy idea" or the missing witness?',
      },
      {
        type: 'paragraph',
        text: 'Judge Barrington Reid asked: if the cameras exist, why is there no footage of fatal shootings?',
      },
      {
        type: 'paragraph',
        text: '**Simone Grant** said the cameras are coming. In January 2026, the police confirmed 1,000 body-worn cameras. By late May 2026, INDECOM\'s Commissioner said 1,500 were deployed daily. By December 2026, the police were reported to have 1,750, with a target of 4,000. On 22 May 2026, the Prime Minister said the rollout is staged because of training, broadband and storage: "We simply don\'t have the resources to do it all at once."',
      },
      {
        type: 'paragraph',
        text: '**Devon Clarke** replied: "Coming — but not where the deaths happen." In June 2026, INDECOM said no body-worn cameras were used in five fatal shootings that left 11 men dead within 24 hours. On 24 April 2026, the Observer reported Minister Chang saying: "This thing that you must wear a camera when you going to look for a man who has a M16 that\'s firing 60 rounds per second is a crazy idea."',
      },
      {
        type: 'subheading',
        text: 'Mr. Kent Blake brings the receipts on the record',
      },
      {
        type: 'paragraph',
        text: 'In January 2026, Jamaicans for Justice noted that Commissioner Blake answered "absolutely" when asked if body cameras would be used in planned operations. On 21 April 2026, Minister Chang told the Sectoral Debate: "deployment is decided by the commissioner of police." And INDECOM\'s report on 2024 found that a camera was deployed in one fatal planned operation that year — and it was not switched on.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant said the Prime Minister also pointed to the limits of the equipment: "if an officer is crawling on the ground, the camera may be facing downward." And in May 2026, Minister Chang said: "Culture is not changed by cameras… trust is not built by a device. It is built by conduct, accountability, and leadership."',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke pointed to former Deputy Commissioner Mark Shields, who said on 24 April 2026: "The suggestion that armed environments are incompatible with body-worn cameras was tested and rejected years ago by police agencies operating in far more challenging and dangerous conditions than Jamaica currently faces." "If other forces can do it under fire, why not ours?" Devon Clarke asked.',
      },
      {
        type: 'subheading',
        text: 'Miss Joy cross-examines both sides',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy said: "Camera nuh shoot nobody. If di camera deh pan di scene, di truth have a witness. So mi ask di both a unu — who fraid fi di camera?"',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant answered that nobody is afraid of accountability, that 1,750 cameras are already out there, and that the concern was training, broadband and resources, not hiding from the public.',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy pressed her: "Miss Grant, mi nuh ask how much camera deh out deh. Mi ask who fraid fi di camera. Answer mi straight."',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant answered: "Straight, Miss Joy: nobody on my side is afraid of the camera. If a camera is there, it should be on." Her point, she said, is that the rollout takes training, broadband and storage, not that anyone should hide from it.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke answered: "If nobody is afraid of the camera, then switch them on for planned operations." When five fatal shootings leave 11 men dead in 24 hours with zero cameras used, he said, Jamaicans draw their own conclusions.',
      },
      {
        type: 'heading',
        text: 'Round 4: Who feels safe?',
      },
      {
        type: 'paragraph',
        text: 'Judge Barrington Reid asked whether fear of the gunman has been replaced by fear of the police.',
      },
      {
        type: 'paragraph',
        text: '**Devon Clarke** quoted Opposition spokesman Fitz Jackson, who told Parliament on 6 October 2026: "there are growing numbers of Jamaicans who are afraid of the police." Fitz Jackson said that in every police fatality, "you can write what the script is going to be and just put in the [new] name and the address." In the Latoya Bulgin case in St James, he said surveillance footage "contradicted aspects of the statement issued by the police." "When people cannot trust the account, they do not feel safe," Devon Clarke said.',
      },
      {
        type: 'paragraph',
        text: '**Simone Grant** pointed to the people who lived under the gangs. On 2 December 2026, the Gleaner reported St James enjoying 38 murder-free days. Mount Salem resident Marlon Woolery said: "This is the best of Mount Salem since the 1980s… no shot nah fire again. The gang dem mash up." Joy Brissette said: "Inna de evening time, di bwoy dem can go play football in peace. The old people dem start go a night church again, so de place good." "That is what safety sounds like," Simone Grant said.',
      },
      {
        type: 'subheading',
        text: 'Mr. Kent Blake brings the receipts',
      },
      {
        type: 'paragraph',
        text: 'On 2 December 2026, Parliament extended the seven Zones of Special Operations by six months, to the end of May 2027, including Mount Salem and Norwood in St James. On 21 December 2026, Nationwide reported that the police anti-gang division had impacted 39 gangs since the start of 2026, disrupting 11.',
      },
      {
        type: 'subheading',
        text: 'The watchdogs, and the accountability record',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke asked about the watchdogs. In April 2026, a civil society coalition including Jamaicans for Justice questioned whether the Prime Minister\'s commitment that body cameras "are not optional" was "genuine or merely rhetorical". In December 2026, the Advocates Network called for a published plan for investigating fatal police shootings, and for public figures on how many cases reach court. The UN Human Rights Committee wants officers to wear cameras, keep them running during operations, and face penalties if they fail to. "If the country felt safe, why are so many asking for proof?" he asked.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant replied that accountability is working too. INDECOM reported on 10 November 2026 that 24 members of the security forces had been charged in 2026 in incidents it investigated. On 2 October 2026, a former constable was sentenced to 22 years and six months for manslaughter in the June 2025 shooting of 20-year-old D\'Jonnay Graham. "When officers break the law, they face the court," she said.',
      },
      {
        type: 'subheading',
        text: 'Miss Joy cross-examines both sides',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy said: "Mi glad fi di Mount Salem people. But a modda who lose har son — she feel safe? Di old lady who go a night church — she fraid fi di gunman, or she fraid fi di police too? Answer mi dat."',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke answered that the mother and the churchgoer are the people who cannot be ignored. Real safety, he said, means walking to night church without fearing a gunman or an unrecorded police raid.',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant answered that they both deserve peace, and that bringing Jamaica on pace for fewer than 500 murders for the first time since 1989 is the biggest step taken toward giving them that peace.',
      },
      {
        type: 'subheading',
        text: 'Audience question',
      },
      {
        type: 'paragraph',
        text: 'An audience member asked Simone Grant: "if the numbers say Jamaica is safer, why do so many people still say they are afraid of the police?"',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant first asked whether the question meant afraid of the police in general, or afraid because some families dispute what happened. The audience member clarified: "Afraid because some families dispute what happened, and there is no footage."',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant answered that fear does not disappear overnight. For decades, Jamaicans lived with gangs, and trust takes time to rebuild. But, she said, fewer murders, fewer robberies, fewer shootings, communities going back outside at night, and police fatal shootings down 10 per cent from 2025 show that safety is being built. "The job now is to make sure every Jamaican feels it."',
      },
      {
        type: 'heading',
        text: 'Round 5: The verdict question — safer, or a different fear?',
      },
      {
        type: 'paragraph',
        text: 'Judge Barrington Reid asked both sides to put it all together: is this really a safer Jamaica, or is the country trading one fear for another?',
      },
      {
        type: 'paragraph',
        text: '**Simone Grant** said the measure of safety is whether people survive. In 2017, 1,647 murders. In 2025, 673. In 2026, 478 by 12 December, on pace for below 500 for the first time since 1989. Police shootings are down too, and the gangs in Mount Salem are broken. "If that is not safer, the word has no meaning," she said.',
      },
      {
        type: 'paragraph',
        text: '**Devon Clarke** replied: "The word has meaning, Miss Grant — for everyone." He pointed to 271 people killed by the police by 21 December 2026, about half of 2025\'s deaths in planned operations, no cameras in five fatal shootings that killed 11 men in June 2026, and families disputing police accounts with no footage to settle it. "A country can have fewer murders and still have people afraid of the people meant to protect them," he said.',
      },
      {
        type: 'subheading',
        text: 'Mr. Kent Blake brings the receipts for the record',
      },
      {
        type: 'paragraph',
        text: 'Both sides agree on one fact, Mr. Kent Blake said: police fatal shootings are down 10 per cent in 2026 from 2025. Both sides also have this on the record: in October 2026, Minister Chang said he is "convinced that the fatal shootings are a result of the circumstances under which [the security forces operate]". INDECOM\'s Commissioner said on 27 May 2026: "No democratic society can ignore the equally important reality that the State\'s coercive powers must always be exercised transparently, lawfully, proportionately, and subject to objective review."',
      },
      {
        type: 'paragraph',
        text: 'Simone Grant said fewer murders means fewer of those circumstances, recalling the Minister\'s statement that as homicides fall, police fatal shootings are likely to fall too.',
      },
      {
        type: 'paragraph',
        text: 'Devon Clarke replied: "Then there is no reason to fear the camera. If the shootings are justified by the circumstances, let the footage show it."',
      },
      {
        type: 'paragraph',
        text: 'Miss Joy closed the round: "Mi want di murder dem stay down. And mi want di truth come out every time somebody dead. Jamaica deserve di two."',
      },
      {
        type: 'heading',
        text: 'Closing statements',
      },
      {
        type: 'pullquote',
        text: 'Four hundred and seventy-eight murders by the twelfth of December, on pace for the lowest since nineteen eighty-nine. Robberies and shootings down. Mount Salem\'s old people going back to night church. Police fatal shootings down ten per cent from twenty twenty-five, and cameras rolling out toward four thousand. Jamaica is measurably safer — and the numbers prove it.',
        attribution: 'Simone Grant, for a safer Jamaica',
      },
      {
        type: 'pullquote',
        text: 'Two hundred and seventy-one killed by the security forces by the twenty-first of December — still far above twenty twenty-four. Planned operations behind about half of twenty twenty-five\'s deaths. No cameras on five fatal shootings in June. A minister calling cameras on planned operations \'a crazy idea\'. Fewer murders is a victory. But until every Jamaican can see what happened, and trust it, this is not safety for everyone.',
        attribution: 'Devon Clarke, for accountability',
      },
      {
        type: 'heading',
        text: 'The court\'s presentation',
      },
      {
        type: 'paragraph',
        text: 'Judge Barrington Reid said the presentation was only about the arguments, not the people.',
      },
      {
        type: 'paragraph',
        text: 'On the numbers, one side points to 478 murders by 12 December 2026, and a country on pace for its lowest total since 1989. The other points to 271 people killed by the security forces by 21 December 2026 — down from 2025, but still far above 2024.',
      },
      {
        type: 'paragraph',
        text: 'On circumstance or choice, one side says officers face armed men, and some officers have died. The other says about half of 2025\'s deaths came in planned operations, and families dispute some police accounts.',
      },
      {
        type: 'paragraph',
        text: 'On body cameras, one side says the rollout is under way, with limits of equipment and resources. The other says cameras are still missing where the fatal encounters happen.',
      },
      {
        type: 'paragraph',
        text: 'On who feels safe, Mount Salem residents say the shooting has stopped. Watchdogs and critics say too many Jamaicans still fear the police.',
      },
      {
        type: 'paragraph',
        text: 'The court stood here: the fall in murders is real, and lives are being saved. But safety is also about trust, and trust depends on what the public can see.',
      },
      {
        type: 'paragraph',
        text: 'Judge Barrington Reid then put the verdict to the audience: "Jamaica, the final verdict is yours. Weigh the exhibits, and tell us in the comments: two hundred and seventy-one killed by police — is this really a safer Jamaica?"',
      },
      {
        type: 'heading',
        text: 'Key figures from the hearing',
      },
      {
        type: 'table',
        headers: [
          'Figure',
          'What the hearing said',
        ],
        rows: [
          [
            '1,647',
            'Murders in 2017',
          ],
          [
            '1,141',
            'Murders in 2024',
          ],
          [
            '673',
            'Murders in 2025, the lowest in three decades',
          ],
          [
            '478',
            'Murders from 1 January to 12 December 2026, 25 per cent fewer than the same period of 2025',
          ],
          [
            '24',
            'Murders recorded in November 2026',
          ],
          [
            'Below 500',
            'Where Jamaica is on pace to finish in 2026, for the first time since 1989, per the Associated Press on 22 December 2026',
          ],
          [
            'Nearly 31 per cent',
            'Fall in robberies',
          ],
          [
            '29 per cent',
            'Fall in shootings',
          ],
          [
            '127',
            'People killed by the security forces in 2021',
          ],
          [
            '189',
            'People killed by the security forces in 2024',
          ],
          [
            '311',
            'People killed by the security forces in 2025, the highest since 2010, per INDECOM',
          ],
          [
            '271',
            'People killed by the security forces from 1 January to 21 December 2026, against 304 in the same period of 2025, down 10 per cent',
          ],
          [
            '231',
            'Deaths at the hands of the security forces, cited by Fitz Jackson on 6 October 2026',
          ],
          [
            'About 50 per cent',
            'Share of 2025 fatalities in planned police operations, per INDECOM',
          ],
          [
            '34 per cent',
            'Planned operations studied from 2022 to 2024 with accounts that conflicted with the police version, per INDECOM',
          ],
          [
            '29 per cent',
            'Planned operations studied from 2022 to 2024 with no search warrant, per INDECOM',
          ],
          [
            '67',
            'People killed in multiple-fatality incidents in 2026, as reported by INDECOM on 14 September 2026, against 62 in all of 2025',
          ],
          [
            '32 of 186',
            'Illegal firearms seized after fatal confrontations and linked to earlier crimes, out of firearms recovered after fatal shootings from 1 January to 24 November 2026',
          ],
          [
            '83',
            'Earlier crimes linked to those 32 firearms, including 44 murder incidents with 66 deaths',
          ],
          [
            '1,000',
            'Body-worn cameras confirmed by the police in January 2026',
          ],
          [
            '1,500',
            'Body-worn cameras deployed daily by late May 2026, per INDECOM\'s Commissioner',
          ],
          [
            '1,750',
            'Body-worn cameras police were reported to have by December 2026, toward a target of 4,000',
          ],
          [
            '11',
            'Men killed in five fatal shootings within 24 hours in June 2026 in which, INDECOM said, no body-worn cameras were used',
          ],
          [
            '38',
            'Murder-free days St James was reported to be enjoying, per the Gleaner on 2 December 2026',
          ],
          [
            'Seven',
            'Zones of Special Operations extended on 2 December 2026 to the end of May 2027',
          ],
          [
            '39',
            'Gangs impacted by the police anti-gang division since the start of 2026, with 11 disrupted, per Nationwide on 21 December 2026',
          ],
          [
            '24',
            'Members of the security forces charged in 2026 in incidents INDECOM investigated, as reported on 10 November 2026',
          ],
          [
            '22 years and six months',
            'Sentence handed on 2 October 2026 to a former constable for manslaughter in the June 2025 shooting of D\'Jonnay Graham',
          ],
        ],
      },
      {
        type: 'exhibits',
        items: [
          {
            label: 'EXHIBIT A',
            title: 'Jamaica Murders · 1 Jan – 12 Dec 2026',
            caption: '478 murders, a 25 per cent reduction year-on-year versus 2025, lowest pace since 1989.',
            source: 'Jamaica Information Service (JIS), 15 December 2026, https://jis.gov.jm/prime-minister-hails-2026-murder-reduction-as-major-national-victory/.',
            image: '/assets/exhibits/ep3/ep3_exhibit_478_murders.jpg',
          },
          {
            label: 'EXHIBIT B',
            title: 'Multi-Year Murder Timeline — On Pace for Lowest Total Since 1989',
            caption: '2017: 1,647 · 2024: 1,141 · 2025: 673 · 12 December 2026: 478. Robberies down nearly 31 per cent, shootings down 29 per cent, November 2026: 24 murders.',
            source: 'JCF figures via Jamaica Homes crime stats, https://news.jamaica-homes.com/jamaica-crime-stats/; Jamaica Gleaner, 21 January 2026; AP via PBS News, 22 December 2026, https://www.pbs.org/newshour/world/jamaica-nears-a-milestone-as-homicides-on-pace-to-fall-below-500-for-1st-time-since-1989; Observer, 2 December 2026.',
            image: '/assets/exhibits/ep3/ep3_exhibit_murder_timeline.jpg',
          },
          {
            label: 'EXHIBIT C',
            title: 'INDECOM Fatal Shootings Data — Security-Force Fatal Shootings (2021–2026)',
            caption: '2021: 127 · 2024: 189 · 2025: 311, the highest annual total since 2010 and about 65 per cent above 2024 · 2026 to 21 December: 271, down 10 per cent from 304 in the same period of 2025.',
            source: 'INDECOM data; Jamaica Gleaner and Observer (December 2026); 2026 figure as at 21 December 2026. Exhibit plan sources: INDECOM PPO report, October 2025; INDECOM, 23 April 2026; Nationwide 90FM, 21 December 2026, https://nationwideradiojm.com/fatal-security-force-shootings-down-10-in-2026/.',
            image: '/assets/exhibits/ep3/ep3_exhibit_fatal_shootings.jpg',
          },
          {
            label: 'EXHIBIT D',
            title: 'Dr Horace Chang · 7 Oct 2026',
            caption: '"as the homicide rate gets lower, the likelihood is that fatal shootings [by the police] will go lower." Also: "convinced that the fatal shootings are a result of the circumstances under which [the security forces operate]."',
            source: 'Jamaica Observer, 7 October 2026, https://www.jamaicaobserver.com/2026/10/07/chang-lower-murder-rate-will-lead-fewer-fatal-police-shootings/.',
            image: '/assets/exhibits/ep3/ep3_exhibit_chang_oct_2026.jpg',
          },
          {
            label: 'EXHIBIT E',
            title: 'Fitz Jackson · 6 Oct 2026',
            caption: '"there are growing numbers of Jamaicans who are afraid of the police." "More than 50% of the murders reported by criminals… You can write what the script is going to be." On the Latoya Bulgin case, surveillance footage "contradicted aspects of the statement issued by the police."',
            source: 'Jamaica Observer, 7 October 2026, https://www.jamaicaobserver.com/2026/10/07/jamaicans-increasingly-afraid-police-says-jackson/.',
            image: '/assets/exhibits/ep3/ep3_exhibit_jackson_bulgin.jpg',
          },
          {
            label: 'EXHIBIT F',
            title: 'INDECOM Operations Record — Findings on Planned Police Operations',
            caption: 'About 50 per cent of 2025 fatalities occurred during planned police operations. 34 per cent of planned operations reviewed (2022–2024) had conflicting accounts, and 29 per cent had no search warrant.',
            source: 'INDECOM PPO report, October 2025; INDECOM, 23 April 2026; Observer, 31 May 2026.',
            image: '/assets/exhibits/ep3/ep3_exhibit_indecom_planned_operations.jpg',
          },
          {
            label: 'EXHIBIT G',
            title: 'Officers Under Fire — Risk Faced by Security Forces',
            caption: 'Dr Horace Chang, 7 October 2026: "The police are on the road, [if] their lives are at risk then they have to respond." 9 September 2026, Mount Salem, St James: three officers shot by a gunman.',
            source: 'Jamaica Observer, 7 October 2026.',
            image: '/assets/exhibits/ep3/ep3_exhibit_officers_at_risk.jpg',
          },
          {
            label: 'EXHIBIT I',
            title: 'INDECOM Press Releases — Multiple-Fatality Incidents & Mandela Highway',
            caption: 'INDECOM, 14 September 2026: 67 killed in multiple-fatality incidents in 2026, surpassing the 62 recorded in all of 2025. INDECOM, 8 December 2026, Mandela Highway: an off-duty officer shot Sinclair Lowthan; "No firearm was recovered." INDECOM standard principle: "The number of deaths, by itself, does not establish that lawful or unlawful conduct has occurred in any individual case."',
            source: 'INDECOM press releases, 14 September 2026 and 9 December 2026, https://www.indecom.gov.jm/archives/press_release/indecom-investigates-two-fatal-shooting-incidents-in-st-catherine-and-westmoreland.',
            image: '/assets/exhibits/ep3/ep3_exhibit_multiple_fatality_mandela_highway.jpg',
          },
          {
            label: 'EXHIBIT I2',
            title: 'Ballistics & Seized Weapons — Firearms Recovered After Fatal Confrontations',
            caption: '32 of 186, 1 January – 24 November 2026. 83 earlier crimes linked, 44 murder incidents, 66 deaths in linked murders. The card reads "≈ 17% of recovered weapons tested"; the hearing said testing of the rest was still going on.',
            source: 'JCF ballistics report (19 December 2026); Jamaica Observer, 21 December 2026, https://www.jamaicaobserver.com/2026/12/21/guns-seized-fatal-police-confrontations-linked-66-murders-jcf/; CaribDirect, 20 December 2026.',
            image: '/assets/exhibits/ep3/ep3_exhibit_seized_firearms.jpg',
          },
          {
            label: 'EXHIBIT J',
            title: 'The Body-Camera Clash · Apr 2026',
            caption: 'Dr Horace Chang, April 2026, as reported by the Observer on 24 April 2026: "This thing that you must wear a camera when you going to look for a man who has a M16 that\'s firing 60 rounds per second is a crazy idea." The card shows a shortened version of that quote, and Chang\'s "Culture is not changed by cameras." Mark Shields, former Deputy Commissioner, 24 April 2026: those arguments were "tested and rejected years ago…"',
            source: 'Jamaica Observer, 24 April 2026, https://www.jamaicaobserver.com/2026/04/24/global-policing-contradicts-chang-body-worn-cameras-says-mark-shields/; Gleaner, 1 May 2026.',
            image: '/assets/exhibits/ep3/ep3_exhibit_bodycam_debate.jpg',
          },
          {
            label: 'EXHIBIT K',
            title: 'Camera Absence Record — Fatal Operations with Zero Video Footage',
            caption: '2024, INDECOM PPO report: a body-worn camera was deployed in one fatal planned operation, but was not switched on. June 2026: no body-worn cameras were used by officers in five fatal shooting incidents that left 11 men dead. 17 December 2026, Jamaica Gleaner editorial: "There are never any video images from these encounters."',
            source: 'INDECOM PPO report, October 2025; Jamaica Gleaner, 10 June 2026 and 17 December 2026.',
            image: '/assets/exhibits/ep3/ep3_exhibit_no_footage_timeline.jpg',
          },
          {
            label: 'EXHIBIT L',
            title: 'Body-Worn Camera Rollout — Deployment Progress & Resource Constraints',
            caption: 'January 2026: 1,000 body-worn cameras received. Late May 2026: 1,500 deployed daily. December 2026: 1,750 reported in force. Planned total: 4,000. Staged rollout citing training, broadband and secure storage capacity.',
            source: 'Nationwide, 13 January 2026; Observer, 14 January, 21 April and 31 May 2026; OPM, 24 May 2026; Our Today, 9 December 2026.',
            image: '/assets/exhibits/ep3/ep3_exhibit_bwc_rollout_counter.jpg',
          },
          {
            label: 'EXHIBIT N',
            title: 'St James & Mount Salem · Dec 2026',
            caption: '38 days murder-free · 7 ZOSOs · 39 gangs impacted. Woolery: "This is the best of Mount Salem since the 1980s… no shot nah fire again. The gang dem mash up." Brissette: "…di bwoy dem can go play football in peace. The old people dem start go a night church again…"',
            source: 'Gleaner and Observer, 2 December 2026; Nationwide, 21 December 2026. Gleaner, 2 December 2026: https://jamaica-gleaner.com/article/news/20261202/st-james-basking-38-murder-free-days. The background photo shows a street scene with people, including children, at a distance.',
            image: '/assets/exhibits/ep3/ep3_exhibit_st_james_communities.jpg',
          },
          {
            label: 'EXHIBIT O',
            title: 'UN & Human Rights Record — Calls for Transparency & Mandatory Cameras',
            caption: 'JFJ-led coalition, April 2026: questioned whether stated reform commitments were "genuine or merely rhetorical". Advocates Network, December 2026: called for a published investigation plan and public figures on cases reaching court. UN Human Rights Committee, October 2026: recommended body-worn cameras be worn, kept running, with penalties for non-compliance.',
            source: 'Jamaica Gleaner, 24 April 2026; Antigua News, 18 December 2026, https://antigua.news/2026/12/18/jamaica-police-shootings-advocates-network-un-human-rights.',
            image: '/assets/exhibits/ep3/ep3_exhibit_watchdogs_un.jpg',
          },
          {
            label: 'EXHIBIT P',
            title: 'Court & Prosecution Record — Charges & Sentencing in INDECOM Cases',
            caption: '24 members of the security forces charged in INDECOM-investigated incidents in 2026, as at 10 November 2026. 22.5 years: former constable sentenced on 2 October 2026 to 22 years, 6 months for manslaughter in the 25 June 2025 shooting of D\'Jonnay Graham.',
            source: 'INDECOM press releases, 7 October 2026 and 10 November 2026.',
            image: '/assets/exhibits/ep3/ep3_exhibit_charges_sentencing.jpg',
          },
          {
            label: 'EXHIBIT IC',
            title: 'Exhibit IC · Body-Worn Camera Benchmarks — How Jamaica Compares Globally',
            caption: 'Axon Body 3 (received January 2026): 30-second pre-event buffer, about 12-hour charge, station dock auto-upload, full audit trail. Jamaica: 1,750, toward 4,000 target. London (Met): 22,000+ officers since 2016. United States: 47 per cent of agencies by 2016. Trinidad and Tobago: 1,192 bought, 2021–2023.',
            source: 'Axon Body 3 specifications; OPM; INDECOM; Metropolitan Police; U.S. DOJ (2022); Trinidad and Tobago Police Service commissioner (September 2026).',
            image: '/assets/exhibits/ep3/ep3_info_corner_global_comparison.jpg',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Watch the full cut',
      },
      {
        type: 'youtubeEpisode',
        youtubeId: 'gSf7p-2vXdM',
        title: '271 Killed by Police — Is This Really a Safer Jamaica?',
      },
      {
        type: 'heading',
        text: 'Verified Short from the case',
      },
      {
        type: 'youtubeShorts',
        items: [
          {
            id: 'short-ep3-drama',
            title: 'Watch What Happens During a Police Confrontation (No Cameras)',
            youtubeId: 'XLsqSJsLLC8',
          },
          {
            id: 'short-ic-s01',
            title: 'How Police Body Cameras Actually Work',
            youtubeId: 'vwX5PrSJ5tk',
          },
        ],
      },
    ],
  },
  {
    slug: 'info-corner-police-body-cameras',
    title: 'How Police Body Cameras Work: Jamaica, London, the United States and Trinidad and Tobago',
    subtitle: 'The Yaad Court Info Corner explains how police body-worn cameras record, store and keep an audit trail, then compares Jamaica\'s staged rollout with London, the United States and Trinidad and Tobago. The segment\'s conclusion: cameras alone are not enough unless footage is recorded, stored and open to independent review.',
    episodeNumber: 0,
    publishedAt: '2026-12-26',
    readTimeMinutes: 8,
    author: 'Brandon Pruitt',
    category: 'Info Corner',
    tags: [
      'police',
      'body cameras',
      'info-corner',
    ],
    heroImage: '/assets/ptCdeJse_vA_maxresdefault.jpg',
    heroAlt: 'Yaad Court Info Corner — How Police Body Cameras Work',
    seoTitle: 'How Police Body Cameras Work in Jamaica and Abroad | Yaad Court Info Corner',
    seoDescription: 'The Yaad Court Info Corner explains how police body-worn cameras record, store and keep an audit trail, then compares Jamaica\'s staged rollout with London, the United States and Trinidad and Tobago. The segment\'s conclusion: cameras alone are not enough unless footage is recorded, stored and open to independent review.',
    youtubeVideoId: 'ptCdeJse_vA',
    shorts: [],
    blocks: [
      {
        type: 'heading',
        text: 'What the Info Corner covers',
      },
      {
        type: 'paragraph',
        text: 'The Info Corner is a short factual explainer, not a debate. The host asks how body-worn cameras actually work, walks through standby, recording, charging and storage, and then compares Jamaica with three other places. The footage is labelled simulated footage.',
      },
      {
        type: 'heading',
        text: 'How a body-worn camera records',
      },
      {
        type: 'paragraph',
        text: 'On standby, the Axon Body 3, the model Jamaica received in January 2026, buffers the previous 30 seconds by default, without sound, and saves them once recording starts. That pre-event buffer means the moments just before an officer presses record can still be kept.',
      },
      {
        type: 'paragraph',
        text: 'A full charge lasts about 12 hours. Back at the station, a dock charges the camera and uploads the footage to secure storage.',
      },
      {
        type: 'heading',
        text: 'Storage and the audit trail',
      },
      {
        type: 'paragraph',
        text: 'In a March 2022 U.S. Justice Department survey, agencies named storage and infrastructure a top challenge. The Bureau of Justice Assistance survey of 68 agencies found storage and infrastructure requirements cited by 25 per cent, behind cost, staffing and resources at 28 per cent.',
      },
      {
        type: 'paragraph',
        text: 'Every file needs an audit trail of who opened, copied or changed it. UK National Police Chiefs\' Council guidance from October 2022 says a body-worn video management platform must provide a full audit record for any file, showing any interaction with it.',
      },
      {
        type: 'heading',
        text: 'Jamaica\'s rollout',
      },
      {
        type: 'paragraph',
        text: 'Jamaica is rolling out in stages. In May 2026, Prime Minister Holness said about 1,000 cameras were deployed, citing training, broadband, secure storage and evidence management. The Office of the Prime Minister said the rollout is staged so those systems are in place, and that the resources are not there to do it all at once.',
      },
      {
        type: 'paragraph',
        text: 'By December 2026, police were reported to have 1,750 cameras, toward a target of 4,000. The Ministry of National Security set the medium-term goal of 4,000 body-worn cameras for a force of more than 14,000 officers.',
      },
      {
        type: 'paragraph',
        text: 'Yet INDECOM says no body-worn cameras were used in five fatal shootings that killed 11 men in 24 hours in June 2026.',
      },
      {
        type: 'heading',
        text: 'London',
      },
      {
        type: 'paragraph',
        text: 'London issued body cameras to over 22,000 officers from 2016. Footage is uploaded automatically to a secure server and deleted after 30 days unless needed as evidence. BBC News in October 2016 described the Metropolitan Police rollout as believed to be the largest-scale use of body-worn cameras in the world.',
      },
      {
        type: 'heading',
        text: 'United States',
      },
      {
        type: 'paragraph',
        text: 'By 2016, 47 per cent of U.S. state and local police agencies had acquired body cameras. Among agencies without them, 77 per cent cited storage and disposal costs. The Bureau of Justice Statistics figures cover 15,328 general-purpose state and local law enforcement agencies.',
      },
      {
        type: 'heading',
        text: 'Trinidad and Tobago',
      },
      {
        type: 'paragraph',
        text: 'Trinidad and Tobago bought 1,192 body cameras from 2021 to 2023. By September 2026, its commissioner said just over 100 worked. A CNC3 report on 19 November 2026, based on a freedom-of-information response, said hundreds were unserviceable or unsupported.',
      },
      {
        type: 'heading',
        text: 'The takeaway',
      },
      {
        type: 'pullquote',
        text: 'Cameras alone are not enough: footage must be recorded, stored and independently reviewable.',
      },
      {
        type: 'paragraph',
        text: 'The comparison strip closes on the same test for every country: recorded, stored, and open to independent review. The segment then points viewers to Episode 3, "271 Killed by Police — Is This Really a Safer Jamaica?"',
      },
      {
        type: 'heading',
        text: 'Key figures',
      },
      {
        type: 'table',
        headers: [
          'Figure',
          'Detail',
          'Source',
        ],
        rows: [
          [
            'Axon Body 3',
            'Model Jamaica received in January 2026',
            'Nationwide 90FM, 13 January 2026',
          ],
          [
            '30 seconds',
            'Default pre-event buffer, video only',
            'Axon Body 3 user manual',
          ],
          [
            'About 12 hours',
            'Battery life on a full charge',
            'Axon Body 3 user manual',
          ],
          [
            '25%',
            'Agencies naming storage and infrastructure a top digital-evidence challenge',
            'Bureau of Justice Assistance, March 2022',
          ],
          [
            'About 1,000',
            'Cameras deployed, as stated in May 2026',
            'Office of the Prime Minister, 24 May 2026',
          ],
          [
            '1,750',
            'Cameras reported by December 2026',
            'OurToday, 9 December 2026',
          ],
          [
            '4,000',
            'Medium-term target',
            'Ministry of National Security, 12 January 2026',
          ],
          [
            'Five shootings, 11 men',
            'Fatal shootings in 24 hours in June 2026 in which INDECOM said no body-worn cameras were used',
            'Jamaica Gleaner, 10 June 2026',
          ],
          [
            '22,000+',
            'London officers issued body cameras from 2016',
            'BBC News and Ars Technica, October 2016',
          ],
          [
            '30 days',
            'London footage deleted unless needed as evidence',
            'BBC News, October 2016',
          ],
          [
            '47%',
            'U.S. state and local agencies that had acquired body cameras by 2016',
            'Bureau of Justice Statistics, 2016',
          ],
          [
            '77%',
            'U.S. agencies without body cameras that cited storage and disposal costs',
            'Bureau of Justice Statistics, 2016',
          ],
          [
            '1,192',
            'Body cameras bought by Trinidad and Tobago, 2021–2023',
            'CNC3, 19 November 2026',
          ],
          [
            'Just over 100',
            'Trinidad and Tobago cameras the commissioner said worked, September 2026',
            'CNC3, 19 November 2026',
          ],
        ],
      },
      {
        type: 'exhibits',
        items: [
          {
            label: 'EXHIBIT A',
            title: 'Pre-Event Buffer',
            caption: '30 seconds default, video only.',
            source: 'Axon Body 3 Camera User Manual; Axon Body 4 product guide. Yaad Court graphic.',
            image: '/assets/exhibits/info-corner/ic_pre_event_buffer.jpg',
          },
          {
            label: 'EXHIBIT B',
            title: 'Dock · Charge + Upload',
            caption: 'The dock charges the camera and uploads footage to secure storage.',
            source: 'Axon Body 3 Camera User Manual. Yaad Court graphic.',
            image: '/assets/exhibits/info-corner/ic_dock_charge_upload.jpg',
          },
          {
            label: 'EXHIBIT C',
            title: 'Storage & Infrastructure',
            caption: 'Named a top challenge (25%).',
            source: 'Bureau of Justice Assistance, An Examination of Body-Worn Camera Digital Evidence Management Strategies, March 2022, https://bja.ojp.gov/library/publications/examination-body-worn-camera-digital-evidence-management-dem-strategies.',
            image: '/assets/exhibits/info-corner/ic_storage_infrastructure.jpg',
          },
          {
            label: 'EXHIBIT D',
            title: 'Audit Trail · Retention Rules',
            caption: 'Who opened, copied or changed every file.',
            source: 'National Police Chiefs\' Council, Body-Worn Video Guidance, October 2022.',
            image: '/assets/exhibits/info-corner/ic_audit_trail.jpg',
          },
          {
            label: 'EXHIBIT E',
            title: 'Jamaica · Body-Worn Cameras',
            caption: 'Target 4,000, with training, broadband, secure storage and evidence management. The card notes that in June 2026 INDECOM said no body-worn cameras were used in five fatal shootings, and 11 men died in 24 hours.',
            source: 'Office of the Prime Minister, 24 May 2026; Ministry of National Security, 12 January 2026; OurToday, 9 December 2026; Jamaica Gleaner, 10 June 2026.',
            image: '/assets/exhibits/info-corner/ic_jamaica_rollout.jpg',
          },
          {
            label: 'EXHIBIT F',
            title: 'London · Metropolitan Police',
            caption: '22,000+ officers issued body cameras from 2016. Automatic upload to a secure server. Deleted after 30 days unless needed as evidence.',
            source: 'BBC News, October 2016, https://www.bbc.com/news/uk-england-london-37654326; Ars Technica, October 2016.',
            image: '/assets/exhibits/info-corner/ic_london_met.jpg',
          },
          {
            label: 'EXHIBIT G',
            title: 'United States',
            caption: '47% of state and local police agencies had acquired body cameras by 2016. 77% of agencies without body cameras cited video storage and disposal costs.',
            source: 'Bureau of Justice Statistics, Body-Worn Cameras in Law Enforcement Agencies, 2016, https://bjs.ojp.gov/press-release/body-worn-cameras-law-enforcement-agencies-2016.',
            image: '/assets/exhibits/info-corner/ic_united_states.jpg',
          },
          {
            label: 'EXHIBIT H',
            title: 'Trinidad & Tobago',
            caption: '1,192 body cameras bought, 2021–2023.',
            source: 'CNC3, 19 November 2026, https://www.cnc3.co.tt/foi-response-reveals/.',
            image: '/assets/exhibits/info-corner/ic_trinidad_tobago.jpg',
          },
          {
            label: 'EXHIBIT I',
            title: 'The System Behind the Camera — Cameras Alone Are Not Enough',
            caption: 'Jamaica 1,750; London Met 22,000+; United States 77%; Trinidad & Tobago about 100. Recorded · Stored · Open to independent review.',
            source: 'Yaad Court comparison graphic, drawing on the sources listed above.',
            image: '/assets/exhibits/info-corner/ic_comparison_strip.jpg',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Watch the full cut',
      },
      {
        type: 'youtubeEpisode',
        youtubeId: 'ptCdeJse_vA',
        title: 'How Police Body Cameras Work: Jamaica, London, the United States and Trinidad and Tobago',
      },
    ],
  },
]

/** Display byline name; blank/missing author falls back to Editorial. */
export function getStoryAuthor(story: Pick<Story, 'author'>): string {
  return story.author?.trim() || 'Editorial'
}

/** Article JSON-LD author: Person when named, Organization when Editorial fallback. */
export function storyAuthorJsonLd(story: Pick<Story, 'author'>): {
  '@type': 'Person' | 'Organization'
  name: string
} {
  const name = story.author?.trim()
  if (name) {
    return { '@type': 'Person', name }
  }
  return { '@type': 'Organization', name: 'Yaad Court Editorial' }
}

export function getPublishedStories(): Story[] {
  return [...STORIES].sort((a, b) => {
    if (a.publishedAt === b.publishedAt) return b.episodeNumber - a.episodeNumber
    return a.publishedAt < b.publishedAt ? 1 : -1
  })
}

export function getStoryBySlug(slug: string): Story | undefined {
  return STORIES.find((story) => story.slug === slug)
}

export function getStoryByEpisodeNumber(episodeNumber: number): Story | undefined {
  if (episodeNumber <= 0) return undefined
  return STORIES.find((story) => story.episodeNumber === episodeNumber)
}

export function getStoryByYoutubeId(youtubeId: string): Story | undefined {
  return STORIES.find((story) => story.youtubeVideoId === youtubeId)
}

export function storyPath(slug: string): string {
  return `/stories/${slug}`
}

export function youtubeEmbedUrlQuiet(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`
}

export function youtubeShortEmbedUrl(youtubeId: string): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`
}
