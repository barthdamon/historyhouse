'use strict';

let express = require('express');
let app = express();

let events = [
    {
      event_identifier: "kru-withdraws",
      title: "Khrushchev Withdraws From Cuba",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/khruschevWithdrawsNews.jpg",
        caption: "News",
        credit: "New York Herald Tribune"
      },
      start_date: {
        month: "11",
        day: "28",
        year: "1962"
      },
      text: {
        headline: "Khrushchev Announces Withdrawal of Missiles From Cuba",
        text: " "
      }
    },
    {
      event_identifier: "i-have-a-dream",
      title: "I Have A Dream...",
      media: {
        url: "https://www.youtube.com/watch?v=3vDWWy4CMhE",
      },
      start_date: {
        month: "8",
        day: "28",
        year: "1963"
      },
      text: {
        headline: "I Have A Dream...",
        text: " "
      }
    },
    {
      event_identifier: "jfk-assasinated",
      title: "JFK Assasinated",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/jfkassasinated.jpg",
      },
      start_date: {
        month: "11",
        day: "22",
        year: "1963"
      },
      text: {
        headline: "President John F. Kennedy Assasinated",
        text: "President John F. Kennedy was assassinated as he rode in a motorcade through Dealey Plaza in downtown Dallas, Texas while campaigning for the next preisdential election. Police have arrested Lee Harvey Oswald. He is being held for the assassination of President Kennedy and the fatal shooting, shortly afterward, of Patrolman J. D. Tippit on a Dallas street."
      }
    },
    {
      event_identifier: "civil-rights-act",
      title: "Civil Rights Act",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/civilrightsact.jpg",
      },
      start_date: {
        month: "7",
        day: "2",
        year: "1964"
      },
      text: {
        headline: "Civil Rights Act",
        text: "A landmark civil rights and US labor law in the United States that outlaws discrimination based on race, color, religion, sex or national origin."
      }
    },
    {
      event_identifier: "khruschev-retires",
      title: "Khrushchev 'Retires'",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/kru-castro.jpg",
      },
      start_date: {
        month: "10",
        day: "15",
        year: "1964"
      },
      text: {
        headline: "Khrushchev 'Retires'",
        text: "Moscow, Friday, Oct. 16--Premier Khrushchev has been deprived of political power in the Soviet Union. He was replaced by Leonid I. Brezhnev, 57 years old, as First Secretary of the Communist party and by Aleksei N. Kosygin, 60, as Premier. Mr. Khrushchev, who is 70, even lost his seat in the Presidium of the Central Committee of the party, the third most important position he held in the leadership. This indicated that he had fallen into disgrace."
      }
    },    
    {
      event_identifier: "vietnam-escalates",
      title: "Johnson Orders More Troops to Vietnam",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/vietnamEngage.jpg",
      },
      start_date: {
        month: "7",
        day: "6",
        year: "1965"
      },
      text: {
        headline: "Johnson Orders More Troops to Vietnam",
        text: "Johnson authorizes American ground troops to move into the surrounding area and to engage Viet Cong and North Vietnamese forces in combat. He then authorizes an additional 150,000 US troops to be sent to Vietnam."
      }
    },
    {
      event_identifier: "cuban-communist-party",
      title: "Cuban Communist Party Founded",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/cubaCommuistParty.jpg",
      },
      start_date: {
        month: "11",
        day: "3",
        year: "1965"
      },
      text: {
        headline: "Cuban Communist Party Founded",
        text: "The superior guiding force of society and of the State, that organizes and orients common efforts toward the high goals of the construction of socialism and the advancement toward communist society."
      }
    },
    {
      event_identifier: "detroit-race-riots",
      title: "Detroit Race Riots",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/detroit-riots.jpg",
      },
      start_date: {
        month: "7",
        day: "23",
        year: "1967"
      },
      text: {
        headline: "Detroit Race Riots",
        text: "Riots break out in Detroit and Newark over unequal rights and police abuse."
      }
    },
    {
      event_identifier: "che-guerva-dies",
      title: "Che Guerva Killed",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/che_killed.jpg",
      },
      start_date: {
        month: "11",
        day: "9",
        year: "1967"
      },
      text: {
        headline: "Che Guerva Killed",
        text: "Che Guerva is executed by CIA-trained Bolivian military forces while attempting to promote an uprising."
      }
    },
    {
      event_identifier: "rfk-presidency-announcement",
      title: "Robert Kennedy For President!",
      media: {
        url: "https://www.youtube.com/watch?v=X2gsBaTtffk",
      },
      start_date: {
        month: "3",
        day: "16",
        year: "1968"
      },
      text: {
        headline: "Senator Robert F. Kennedy Announces Candidacy for President",
        text: " "
      }
    },
    {
      event_identifier: "mlk-dies",
      title: "MLK Assasinated",
      media: {
        url: "https://www.youtube.com/watch?v=BCrx_u3825g",
      },
      start_date: {
        month: "4",
        day: "4",
        year: "1968"
      },
      text: {
        headline: "Dr. Martin Luther King Assasinated",
        text: "Dr. Martin Luther King, shot and killed by assassins. Robert Kennedy, on the campaign trail, gives a speech on MLK’s legacy…"
      }
    },
    {
      event_identifier: "rfk-dies",
      title: "RFK Fatally Wounded",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/kennedyFuneralTrain.jpg",
      },
      start_date: {
        month: "6",
        day: "6",
        year: "1968"
      },
      text: {
        headline: "Senator Robert F. Kennedy Fatally Wounded",
        text: "After winning the California primary yesterday, Robert F. Kennedy, was shot by assassins in the Ambassador Hotel in Los Angeles. Just like his brother… The senator died in the hospital today. Shooter Sirhan Sirhan has been brought into custody. Although evidence shows evidence of perhaps multiple shooters, as well as a potential conspiracy - as more bullets that the assasin fired were heard, and bullets seem to have been fired from behind Senator Kennedy, when the shooter was directly in front of him. His body was flown to New York City, where, on June 8th, a funeral was held at St. Patrick’s Cathedral. Immediately afterward, the casket was put on a train to Washington. Crowds line the train tracks to Washington for the entire eight hour journey."
      }
    },
    {
      event_identifier: "moon-landing",
      title: "Moon Landing.",
      media: {
        url: "https://www.youtube.com/watch?v=RMINSD7MmT4",
      },
      start_date: {
        month: "7",
        day: "20",
        year: "1969"
      },
      text: {
        headline: "One Giant Leap For Mankind...",
        text: "Neil Armstrong first man to step on the Moon."
      }
    },
    {
      event_identifier: "kent-state-shootings",
      title: "Kent State Shootings",
      media: {
        url: "https://www.youtube.com/watch?v=EZ1fIjPFxXw",
      },
      start_date: {
        month: "5",
        day: "4",
        year: "1970"
      },
      text: {
        headline: "Kent State Shootings",
        text: "Vietnam War drags on despite widespread protests. Protestors on Kent State Campus fired on by United States National Guard."
      }
    },
    {
      event_identifier: "amb-treaty",
      title: "AMB Treaty",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/antiBallisticMissileTreaty.jpg",
      },
      start_date: {
        month: "5",
        day: "26",
        year: "1972"
      },
      text: {
        headline: "Anti Ballistic Missile Treaty",
        text: "An agreement to limit strategic anti-ballistic-missile defensive sites. Intended to slow the arms race that is inevitable in order to successfully strike despite defensive sites."
      }
    },
    {
      event_identifier: "watergate",
      title: "Watergate Scandal",
      media: {
        url: "https://www.youtube.com/watch?v=80OaQ28YFcY",
      },
      start_date: {
        month: "6",
        day: "17",
        year: "1972"
      },
      text: {
        headline: "Watergate Scandal Breaks",
        text: "Several burglars tied to the Nixon administration were arrested in the office of the Democratic National Committee…"
      }
    },
    {
      event_identifier: "nixon-resigns",
      title: "Nixon Resigns",
      media: {
        url: "https://www.youtube.com/watch?v=ZEOGJJ7UKFM",
      },
      start_date: {
        month: "8",
        day: "8",
        year: "1972"
      },
      text: {
        headline: "Nixon Resigns In Face of Impeachment",
        text: " "
      }
    },
    {
      event_identifier: "ussr-afghanistan",
      title: "USSR Invades Afghanistan",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/afghanInvasion.jpg",
      },
      start_date: {
        month: "12",
        day: "24",
        year: "1979"
      },
      text: {
        headline: "Soviet Union Invades Afghanistan",
        text: "Unrest on border of USSR provokes a full on Soviet invasion of Afghanistan. United States sides with Islamic Extremists in fighting for their religious freedom."
      }
    },
    {
      event_identifier: "usa-boycott",
      title: "USA Boycotts Olympics in Russia",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/usaBoycotts.jpg",
      },
      start_date: {
        month: "1",
        day: "21",
        year: "1980"
      },
      text: {
        headline: "USA Boycotts Olympics In Moscow",
        text: " "
      }
    },
    {
      event_identifier: "ussr-boycott",
      title: "USSR Boycotts Olympics in USA",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/sovietBoycott.jpg",
      },
      start_date: {
        month: "7",
        day: "3",
        year: "1984"
      },
      text: {
        headline: "Soviet Union Boycotts Olympics Hosted In Los Angeles",
        text: " "
      }
    },
    {
      event_identifier: "gorbachev-elected",
      title: "Gorbachev Elected Leader of USSR",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/gorbachev.jpg",
      },
      start_date: {
        month: "3",
        day: "11",
        year: "1985"
      },
      text: {
        headline: "Mikhail Gorbachev Elected Leader of USSR",
        text: "Gorbachev is the youngest member of the Politburo."
      }
    },
    {
      event_identifier: "reykjavik-summit",
      title: "Reykjavik Summit",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/reykjavicSummit.jpg",
      },
      start_date: {
        month: "10",
        day: "11",
        year: "1986"
      },
      text: {
        headline: "Reykjavik Summit",
        text: "Gorbachev offers deal to limit IRBM production, which the USSR is the only category of missiles the USSR is beating the United States in. The offer is under the condition the US abandons it's space nuclear program. Reagan turns the deal down, determined to prove his 'Star Wars' critics wrong..."
      }
    },
    {
      event_identifier: "perestroika-glasnost",
      title: "“Perestroika, Glasnost”",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/glastnost.png",
      },
      start_date: {
        month: "11",
        day: "15",
        year: "1986"
      },
      text: {
        headline: "“Perestroika, Glasnost”",
        text: "“Perestroika” (“restructuring”) and “Glasnost” (“openness”). The Soviet Union’s economy is struggling; its citizens chafing under their relatively poor standard of living and lack of freedom. Gorbachev has taken a new approach toward addressing these problems: a reform program that embodies two overarching concepts. Perestroika, his restructuring concept, starts with an overhaul of the top members of the Communist Party. It also focuses on economic issues, replacing the centralized government planning that had been a hallmark of the Soviet system with a greater reliance on market forces. The accompanying concept of glasnost seeks to ease the strict social controls imposed by the government by giving greater freedom to the media and religious groups and allowing citizens to express divergent views."
      }
    },
    {
      event_identifier: "iran-contra",
      title: "Iran Contra Hearings",
      media: {
        url: "https://www.youtube.com/watch?v=2Pa4_NBlYK8",
      },
      start_date: {
        month: "5",
        day: "5",
        year: "1987"
      },
      text: {
        headline: "Iran Contra Hearings",
        text: "The Reagan administration is caught selling arms to Iran in order to secure the release of American prisoners as well as to fund the Contras (guerilla fighters) in Nicaragua."
      }
    },
    {
      event_identifier: "tienamen-square",
      title: "Tienamen Square",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/tianamenSquare.jpg",
      },
      start_date: {
        month: "6",
        day: "4",
        year: "1989"
      },
      text: {
        headline: "Tienamen Square Communist Protests",
        text: "Massive protests led by students in China on inflation, limited preparedness of graduates for the new economy, and restrictions on political participation. The students call for democracy, greater accountability, freedom of the press, and freedom of speech. The State Council declares martial law, mobilizing as many as 300,000 troops to Beijing. The troops ruthlessly suppressed the protests by firing at demonstrators with automatic weapons, killing hundreds of protesters and leading to mass civil unrest."
      }
    },
    {
      event_identifier: "berlin-wall-falls",
      title: "Berlin Wall Falls",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/fallofwall.jpg",
      },
      start_date: {
        month: "11",
        day: "9",
        year: "1989"
      },
      text: {
        headline: "Berlin Wall Falls",
        text: "The reunification of Germany begins..."
      }
    },
    {
      event_identifier: "ussr-ends",
      title: "USSR Ends",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/endofussr.png",
      },
      start_date: {
        month: "12",
        day: "25",
        year: "1991"
      },
      text: {
        headline: "End of The Soviet Union",
        text: "On Christmas day, Gorbachev resigns, and the disollution of the USSR begins. Western capitalist advisors are brought in to privatize the Soviet Unions State Owned Enterprises. Russia forms a new commonwealth."
      }
    }, 
    {
      event_identifier: "cuba-usd-legalization",
      title: "Cuba Legalizes USD",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/cubaLegalizesDollar.jpg",
      },
      start_date: {
        month: "7",
        day: "25",
        year: "1993"
      },
      text: {
        headline: "Cuba Legalizes The US Dollar",
        text: "Abandoned by the USSR, economy in shambles from sanctions, Castro legalizes the US Dollar in an attempt to stabilize the economy, and increase tourism. Even in Cuba, the ideology of communism is virtually dead. The ego-destroying experience of the special period has robbed the country of its material well-being and shattered national confidence. If daily life for most of Cuba's 11 million citizens is a grinding round of poverty, hunger and dead-end jobs. Even the cradle-to-grave health, education and welfare systems, once proudly held up as the 'achievements of the revolution,' are badly compromised. Prostitution, that humiliating hallmark of the Batista years, is back in force; dollar legalization undermines social equality; the centralized economy has yet to deliver basic necessities to most citizens. Unemployment, not known for decades, looms for hundreds of thousands of redundant workers. Dissidents languish in jail."
      }
    },
   {
      event_identifier: "pope-visits-cuba",
      title: "Pope Visits Cuba",
      media: {
        url: "https://www.youtube.com/watch?v=4N_iLno81_k",
      },
      start_date: {
        month: "1",
        day: "24",
        year: "1998"
      },
      text: {
        headline: "Pope John Paul II Visits Cuba",
        text: "Clinging to Marxist ideals, in an economy clinging to life, Castro meets with the Pope. At last Fidel Castro’s nation is beginning to emerge, inch by painful inch, from the darkest years of the 'special period,' when the world predicted that his country and his government would collapse, just as did that of the Soviet Union. Millions around the globe will be watching with fascination as these two giants of the 20th century collide this week on the little island of Cuba. The world according to Marx will touch hands with the word of God. A 100-year-old ideology that proposed a collective paradise of social justice and economic equality on earth will confront a 2,000-year-old belief in the eternal power of devotion to the divine and reverence for human dignity."
      }
    },
   {
      event_identifier: "9-11",
      title: "9/11",
      media: {
        url: "https://www.youtube.com/watch?v=1lKZqqSI9-s",
      },
      start_date: {
        month: "9",
        day: "1",
        year: "2001"
      },
      text: {
        headline: "9/11",
        text: " "
      }
    }, 
    {
      event_identifier: "berlin-wall-falls",
      title: "Prisoners Sent to Guantanamo",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/G-bay.jpg",
      },
      start_date: {
        month: "1",
        day: "1",
        year: "2002"
      },
      text: {
        headline: "Terrorists Sent to Prison In Guantanamo Bay",
        text: "Taliban and Al Queda captives are sent to Guantanamo Bay, Cuba. There they are not subject to domestic torture laws…"
      }
    },
    {
      event_identifier: "hurricane-katrina",
      title: "Hurricane Katrina",
      media: {
        url: "https://www.youtube.com/watch?v=RD0-dvQfARk",
      },
      start_date: {
        month: "8",
        day: "23",
        year: "2005"
      },
      text: {
        headline: "Hurricane Katrina",
        text: "Category 5 Hurricane causes extreme damage along the Gulf Coast."
      }
    },
    {
      event_identifier: "fidel-resigns",
      title: "Fidel Castro Resigns",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/fidelStepsDown.jpg",
      },
      start_date: {
        month: "2",
        day: "20",
        year: "2008"
      },
      text: {
        headline: "Fidel Castro Resigns As Cuba’s President",
        text: "Fidel Castro stepped down Tuesday morning as the president of Cuba after a long illness. In late July 2006, Mr. Castro, who is 81, handed over power temporarily to his brother, Raúl Castro, 76, and a few younger cabinet ministers, after an acute infection in his colon forced him to undergo emergency surgery. Despite numerous operations, he has never fully recovered but has remained active in running government affairs from behind the scenes."
      }
    },
    {
      event_identifier: "obama-elected",
      title: "Obama Elected",
      media: {
        url: "https://www.youtube.com/watch?v=TR-sn2vzmFQ",
      },
      start_date: {
        month: "11",
        day: "4",
        year: "2008"
      },
      text: {
        headline: "Barrack Obama Elected",
        text: " "
      }
    },
    {
      event_identifier: "iran-deal",
      title: "Iran Nuclear Deal",
      media: {
        url: "https://www.youtube.com/watch?v=YXKKiVIg-II",
      },
      start_date: {
        month: "4",
        day: "2",
        year: "2015"
      },
      text: {
        headline: "Iran Nuclear Deal",
        text: "Iran Nuclear Deal put into motion. According to this framework, Iran would redesign, convert, and reduce its nuclear facilities and accept the Additional Protocol (with provisional application) in order to lift all nuclear-related economic sanctions, freeing up tens of billions of dollars in oil revenue and frozen assets. Barrack Omaba speaks out defending the deal, saying it continues a successful legacy of 'strong, principled diplomacy' put forth by former President John F. Kennedy in 1963."
      }
    },
    {
      event_identifier: "trump-elected",
      title: "Trump Elected",
      media: {
        url: "https://www.youtube.com/watch?v=0SLfCkXDAf8",
      },
      start_date: {
        month: "11",
        day: "9",
        year: "2016"
      },
      text: {
        headline: "Donald Trump Elected",
        text: " "
      }
    },
    {
      event_identifier: "raul-steps-down",
      title: "Raul Castro Steps Down",
      media: {
        url: "https://www.youtube.com/watch?v=UuZRIf_SS04",
      },
      start_date: {
        month: "4",
        day: "18",
        year: "2018"
      },
      text: {
        headline: "Raul Castro Steps Down",
        text: "The Castro Dynasty comes to an End."
      }
    },
    {
      event_identifier: "end-iran-deal",
      title: "End of Iran Deal",
      media: {
        url: "https://www.youtube.com/watch?v=05ZwuFZJEOo",
      },
      start_date: {
        month: "5",
        day: "8",
        year: "2018"
      },
      text: {
        headline: "President Trump Pulls out of Iran Deal",
        text: " "
      }
    },
];

exports.presetData = events;