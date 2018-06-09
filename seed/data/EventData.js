'use strict';

let express = require('express');
let app = express();

let events = [
    {
      event_identifier: "kru-withdraws",
      title: "Khruschev Withdraws From Cuba",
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
        headline: "Khruschev Announces Withdrawal of Missiles From Cuba",
        text: ""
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
      title: "Khruschev 'Retires'",
      media: {
        url: "https://s3-us-west-1.amazonaws.com/historyhouse/timelineMedia/statusQuo/kru-castro.jpg",
      },
      start_date: {
        month: "10",
        day: "15",
        year: "1964"
      },
      text: {
        headline: "Khruschev 'Retires'",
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
        url: "https://www.youtube.com/watch?v=ZEOGJJ7UKFM",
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
];

exports.presetData = events;