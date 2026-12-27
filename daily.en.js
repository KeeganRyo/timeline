// Today's Read dalam bahasa Inggris untuk berita yang belum punya bagian "en" di daily.js, dikunci dengan id berita.
// Berita baru dari pipeline (scripts/daily/draft.mjs) membawa terjemahannya sendiri di bagian "en".
// Bentuknya sama dengan daily.js, tapi hanya teksnya (ikon, sumber, dan judul kejadian tetap diambil dari daily.js).
// Dimuat i18n.js hanya di mode Inggris.
window.DAILY_EN = {
  "d20261225-diskon-tiket": {
    alt: "A ferry docked at Merak Port, seen from the deck of another ship",
    title: "In Indonesia, train, ship and plane tickets are discounted until early January",
    lead: "Holiday travel gets cheaper, and the state pays for most of the difference.",
    card: { what: "Many trains and Pelni passenger ships are 30% off, and flights about 11 to 12%. The state pays for most of the difference.", next: "Train discounts end January 4 and the others January 10. After that, prices go back to normal." },
    what: [
      "Over the Christmas 2026 and New Year 2027 holidays, Indonesia's government is discounting four kinds of transport: trains, Pelni passenger ships, ferries and domestic flights. About Rp883 billion (about $48 million) has been set aside.",
      "Commercial economy trains (not the trains whose fares are already subsidized) are 30% off for trips from December 22 to January 4. Economy class on Pelni ships is also 30% off the base fare, for trips from December 17 to January 10.",
      "For trips from December 22 to January 10, economy plane tickets are expected to cost about 11 to 12% less. On 7 ferry routes the port fee is waived, so tickets cost about 21% less."
    ],
    why: {
      h: "If tickets are cheaper, who pays the difference?",
      t: "Mostly the state, through a budget funded mainly by taxes. A plane ticket normally includes VAT, a kind of sales tax that is part of the price. During the discount period, the government covers that tax. Of the roughly Rp883 billion, Rp722 billion is set aside for flights and the rest for trains and ships. The government says the goals are to protect purchasing power (people's ability to buy goods and services) and to boost regional economies."
    },
    who: {
      win: [
        ["People traveling over the holidays", "Their travel costs less, most of all on trains and Pelni ships, which are 30% off."],
        ["Food stalls and guesthouses at the destination", "If more people come, they may get more customers. This is what the government hopes for."]
      ],
      lose: [
        ["The state budget", "Money spent on discounts can't be used for anything else."],
        ["People who aren't traveling", "They pay taxes too, but they don't get the discount."]
      ]
    },
    next: [
      "Cheaper tickets make more people want to travel, so seats on busy dates can sell out faster.",
      "The money saved on tickets can be spent at the destination. How big the effect will be isn't known yet.",
      "Train discounts end January 4 and the others January 10. After that, ticket prices go back to normal."
    ],
    rhyme: {
      same: "The government covers part of a tax so that prices fall and more people want to buy.",
      diff: "The electric car incentive ran for months and aimed to grow a battery industry. The ticket discount lasts only a few weeks, during the holiday season."
    },
    q: {
      q: "Plane tickets are expected to cost about 11 to 12% less this holiday season. What is the main reason?",
      opts: ["Flying a plane has become cheaper", "The government covers the tax on the ticket", "Few people want to fly right now"],
      why: "The cost of the flight hasn't changed. What changed is who pays: the tax that passengers usually pay is now covered by the state."
    },
    src: ["Ministry of Transportation: holiday fare discounts 2026/2027", "Directorate General of Civil Aviation: plane tickets 11 to 12% cheaper", "ANTARA: Rp883.37 billion set aside", "Kontan: Rp722 billion for plane tickets"]
  },
  "d20261223-harga-cabai": {
    alt: "A chili stall at Pare central market in Kediri, East Java",
    title: "Chili and rice prices rise in Indonesia before Christmas, but officials say stocks are enough",
    lead: "Most Indonesians eat rice and chili every day, so when prices rise before the holidays, people feel it right away.",
    card: { what: "Large red chili rose 5.49% from Friday to Monday. Enough stock means the goods are there, not that prices stay still.", next: "The government calls it a seasonal cycle. It's not clear yet how long prices will keep rising." },
    what: [
      "In a detikFinance report published on December 21, 2026, Coordinating Minister for Food Zulkifli Hasan said food stocks for Christmas and New Year are safe and sufficient. The minister also acknowledged a small rise in rice and chili prices. The statement came after a limited cabinet meeting in Hambalang, Bogor.",
      "According to SP2KP, the Trade Ministry's price data, large red chili rose 5.49% between Friday, December 18 and Monday, December 21 to Rp75,518 per kg (about $4). Curly red chili rose 2.69% to Rp81,812 per kg, and medium-grade rice rose 0.04% to Rp14,060 per kg (about 75 cents).",
      "PIHPS, Bank Indonesia's food price data, quoted by Kontan, shows higher numbers. On December 22, curly red chili cost Rp97,250 per kg, up Rp600 from the day before. Neither source explains how its data is collected, so it's not clear which number is closer to real market prices."
    ],
    why: {
      h: "If there's enough food, why can chili and rice prices still rise?",
      t: "Enough stock means the goods are expected to be there. It doesn't mean prices will stay still. According to Zulkifli Hasan, price rises before Christmas, New Year and Eid are a normal seasonal cycle. The stock numbers are also national estimates. Rice stocks at the end of the year are estimated at 13.85 million tons, enough for more than five months. For chili, the estimate is 30 thousand tons of large chili and 33 thousand tons of bird's eye chili, with no word on how long that lasts. Neither source mentions other causes, such as weather or delivery costs."
    },
    who: {
      win: [
        ["People who buy red bird's eye chili", "According to SP2KP, its price fell 1.88% to Rp79,920 per kg on December 21. PIHPS also recorded a drop of Rp50 to Rp105,300 per kg on December 22."]
      ],
      lose: [
        ["Households that cook at home", "Large red chili rose 5.49% from Friday to Monday, according to SP2KP. PIHPS also shows shallots, eggs and chicken rising on December 22."],
        ["Food stalls and small food businesses", "According to PIHPS, on December 22 shallots rose Rp450 to Rp42,950 per kg and chicken rose Rp300 to Rp41,550 per kg."]
      ]
    },
    next: [
      "The Christmas and New Year holidays begin. Zulkifli Hasan calls this rise a seasonal cycle, but the sources don't say how long prices will keep rising.",
      "The sources also don't mention any government step to hold prices down, apart from the assurance that rice, eggs and fish are available.",
      "These are day-to-day price changes, not the official inflation figure from Statistics Indonesia (BPS). Inflation is a general rise in prices. The sources don't say yet how this will affect December inflation."
    ],
    q: {
      q: "The government says food stocks for Christmas and New Year are enough. What does that mean for market prices?",
      opts: ["The goods are expected to be available, but prices can still rise, like red chili before Christmas", "The price of every food item is sure to stay the same until New Year", "The government has fixed chili and rice prices so they can't rise"],
      why: "Enough stock means the goods are there. But SP2KP and PIHPS data still show chili and rice prices rising, and Zulkifli Hasan acknowledged it too."
    },
    src: ["detikFinance, Dec 21, 2026", "Kontan/Momsmoney, Dec 22, 2026 (Bank Indonesia PIHPS data)"]
  },
  "d20261222-harga-bbm": {
    alt: "Pumps for Pertamax, Pertalite and Solar (diesel) fuel at a Pertamina gas station",
    title: "Indonesia keeps its cheap fuel prices until the end of 2026, no decision yet for 2027",
    lead: "Almost everyone who rides a motorbike, drives or takes public transport feels it if subsidized fuel prices change next year.",
    card: { what: "Subsidized gasoline stays at Rp10,000 (about 54 cents) a liter in Jakarta. The state covers the gap with the real cost.", next: "The government is still working out what the budget can afford. The 2027 decision is up to the President." },
    what: [
      "On December 18, 2026, Energy Minister Bahlil Lahadalia announced that the government will keep subsidized fuel prices from rising until December 31, 2026. For 2027, the minister asked for time, because the Energy Ministry is still working out what the state can afford together with the Finance Ministry.",
      "According to CNBC Indonesia, prices at Pertamina stations in Jakarta have not changed since December 1, 2026 and still applied on December 22: Pertalite (subsidized gasoline) at Rp10,000 per liter (about 54 cents) and subsidized Solar (diesel) at Rp6,800. Pertamax, which is not subsidized, costs Rp15,950 (about 86 cents).",
      "On December 22, 2026, National Energy Council (DEN) member Saleh Abdurrahman said it is not certain that Pertalite will go up in 2027, and that the decision is in the President's hands."
    ],
    why: {
      h: "Why does it cost the state more if pump prices don't change?",
      t: "According to Bahlil, world oil prices have been rising since March 2026 because of conflict in the Middle East. Indonesia's crude oil benchmark (ICP) has averaged US$95 a barrel, while the 2026 state budget assumed US$70. When pump prices are held, the state covers the gap with the real cost through subsidies and compensation. Bahlil said that burden has gone up by more than 100%. The government is still holding prices to protect buying power, meaning people's ability to afford what they need."
    },
    who: {
      win: [
        ["People who use motorbikes, cars and public transport", "Subsidized Pertalite and Solar prices won't rise until December 31, 2026, right through the Christmas and New Year holidays."],
        ["Drivers and transport businesses", "Subsidized Solar is still Rp6,800 per liter, so fuel costs won't go up before the year ends."]
      ],
      lose: [
        ["The state budget", "According to CNBC, the government had paid Rp388 trillion (about $21 billion) in energy subsidies and compensation by November 2026. That money can't be used for anything else."],
        ["Households and businesses planning for 2027", "There is no official fuel price yet from January 1, 2027, so next year's costs are still hard to work out."]
      ]
    },
    next: [
      "The Energy Ministry and the Finance Ministry finish the numbers, then meet on them. According to DEN, the final decision is up to the President. It's not clear yet whether 3 kg LPG is part of the review.",
      "If subsidized fuel prices change, Deputy Finance Minister Luky Alfirman said it would come as a package with social assistance to soften inflation, meaning a general rise in prices.",
      "If prices are held, the gap between Pertamax and Pertalite stays at Rp5,950 per liter. According to CNBC, a wider gap can push people toward subsidized fuel, which adds to the subsidy bill."
    ],
    rhyme: {
      same: "World oil prices rise and the fuel subsidy bill swells. The option under discussion is to change prices while giving aid to the public.",
      diff: "In 2005 fuel prices really were raised, along with cash aid (BLT). This time prices are only held until the end of 2026, and there is no decision yet for 2027."
    },
    q: {
      q: "Why can higher world oil prices swell the state budget's burden even when the pump price of Pertalite stays the same?",
      opts: [
        "The state covers the gap between the real cost of fuel and the price at the pump",
        "The government has to buy far more fuel because everyone suddenly drives more",
        "Pertamina pays less tax to the state every time oil prices rise"
      ],
      why: "The pump price is held, but the oil costs more. The state pays the difference through subsidies and compensation, so the budget's burden goes up."
    },
    src: ["Kontan, Dec 18, 2026", "CNBC Indonesia, Dec 18, 2026", "CNBC Indonesia, Dec 22, 2026 (fuel prices)", "CNBC Indonesia, Dec 22, 2026 (National Energy Council)"]
  },
  "d20261216-birate": {
    alt: "The Bank Indonesia building on Jalan M.H. Thamrin, Jakarta",
    title: "Indonesia's central bank raises its key interest rate to 6.25%",
    lead: "Loan and savings rates could follow over the next few months.",
    card: { what: "Bank Indonesia raised it from 6.00% to support the rupiah, Indonesia's money, and keep prices under control.", next: "Banks usually raise their own rates step by step, so borrowing money gets more expensive." },
    what: [
      "At its board meeting on December 15–16, 2026, Bank Indonesia (BI) raised the BI-Rate by 0.25 percentage points, from 6.00% to 6.25%.",
      "BI's reasons: to strengthen the rupiah amid global uncertainty, and to make sure 2027 inflation stays within the 2.5±1% target."
    ],
    why: {
      h: "Why raise interest rates to help the rupiah?",
      t: "US interest rates are expected to stay high and the dollar is strong. Investors tend to move money to where it earns more, and that puts pressure on the rupiah. With higher interest, keeping money in rupiah becomes more attractive."
    },
    who: {
      win: [
        ["Savers", "Interest on savings and time deposits could rise too."],
        ["People who buy imported goods", "A steadier rupiah helps keep down the price of phones, medicine and imported raw materials."]
      ],
      lose: [
        ["Homeowners with a floating-rate mortgage", "Monthly payments could go up when banks adjust their rates."],
        ["Business owners who want to borrow", "Money to open or expand a business gets more expensive."]
      ]
    },
    next: [
      "Banks adjust their loan and savings rates, usually step by step, not overnight.",
      "Loans cost more, so some people and companies put off big purchases.",
      "Prices are held back, but the economy may grow a little more slowly. That's the trade-off."
    ],
    rhyme: {
      same: "A central bank raises interest rates to hold back prices and protect trust in its currency.",
      diff: "Volcker raised rates to nearly 20% to break double-digit inflation. BI raised them by 0.25 points as a precaution."
    },
    q: {
      q: "Why can raising interest rates help the rupiah?",
      opts: ["Keeping money in rupiah becomes more attractive, so it's in less of a hurry to leave the country", "Bank Indonesia can print more rupiah", "The price of every imported good drops right away"],
      why: "Money flows to where returns are attractive. Higher rupiah interest makes people happier to hold rupiah."
    },
    src: ["Bank Indonesia, press release, Dec 16, 2026"]
  },
  "d20261216-qris": {
    alt: "A food cart with a QRIS code in its window",
    title: "Indonesians can now pay with their phone app in Hong Kong",
    lead: "Pay with an app abroad, without having to change cash first.",
    card: { what: "People can pay with a phone app, with no need to exchange cash first.", next: "Uzbekistan is next, in early 2027. If the rupiah weakens, spending abroad still costs more." },
    what: [
      "In the same announcement, Bank Indonesia said cross-border payments with QRIS, Indonesia's shared QR code for payments, start in Hong Kong in the third week of December 2026. Uzbekistan follows in the first quarter of 2027."
    ],
    why: {
      h: "The exchange rate still applies",
      t: "You pay from your rupiah balance, but the merchant receives Hong Kong dollars. The amount is converted at the exchange rate at that moment, so if the rupiah weakens, the same purchase feels more expensive."
    },
    who: {
      win: [
        ["Travelers", "No need to carry a lot of cash or stop at a money changer."],
        ["Digital wallet users", "The same app works at home and abroad."]
      ],
      lose: [["Money changers", "Fewer people need to change cash before they travel."]]
    },
    next: [
      "The more countries connect, the easier it gets to pay across borders.",
      "But if the rupiah weakens, shopping abroad still costs more, however you pay."
    ],
    q: {
      q: "You pay with QRIS in Hong Kong. Why does the value of the rupiah still matter?",
      opts: ["The merchant receives Hong Kong dollars, so your rupiah balance is converted at the exchange rate", "QRIS means exchange rates no longer apply", "Prices in Hong Kong are written in rupiah"],
      why: "QRIS makes paying easier, but it doesn't remove the exchange rate. Your rupiah still have to become Hong Kong dollars."
    },
    src: ["Bank Indonesia, press release, Dec 16, 2026"]
  },
  "d20261201-inflasi": {
    alt: "Sambal and side dishes for sale at a market stall",
    title: "Indonesia's inflation was 3.01% in November, but prices dipped slightly that month",
    lead: "Two numbers, two questions: compared with last year, and compared with last month.",
    card: { what: "Prices are up 3.01% from a year ago. Compared with October they fell 0.04%, mostly because chicken got cheaper.", next: "Prices often rise before Christmas and New Year. BPS, the statistics agency, publishes December's figure in early January." },
    what: [
      "Statistics Indonesia (BPS) says prices rose 3.01% on average compared with November 2025, slightly less than October's 3.23%.",
      "Compared with October 2026, prices actually fell 0.04% (deflation), mainly because chicken got cheaper."
    ],
    why: {
      h: "How can prices rise and fall at the same time?",
      t: "Yearly inflation compares with a year ago, so this year's increases in rice, chili and transport costs still count. The monthly number only compares with last month, when chicken prices were falling."
    },
    who: {
      win: [
        ["People whose pay rose more than 3%", "Their buying power still grew."],
        ["People who buy chicken", "Chicken dishes are a little cheaper this month."]
      ],
      lose: [
        ["People whose pay didn't rise", "The same money buys slightly less this year."],
        ["Chicken farmers", "Lower selling prices can squeeze their income."]
      ]
    },
    next: [
      "3.01% is still within the 2.5±1% target, which means between 1.5% and 3.5%.",
      "Even so, BI raised interest rates in mid-December as a precaution for the rupiah and 2027 inflation.",
      "Prices often rise around Christmas and New Year. BPS releases the December figure in early January."
    ],
    rhyme: {
      same: "Prices rise from year to year, and the same money buys less.",
      diff: "In the 1960s inflation reached hundreds of percent because money was printed to pay for state spending. Now it's about 3% a year, within the target BI protects."
    },
    q: {
      q: "Yearly inflation of 3.01% means…",
      opts: ["Prices are about 3% higher on average than in November last year", "Every single item went up by exactly 3%", "Prices rose 3% compared with last month"],
      why: "It's an average of hundreds of items. Some rose much more, and some fell, like chicken this month."
    },
    src: ["Bisnis.com: BPS, yearly inflation 3.01%", "Bisnis.com: chicken drives deflation", "Katadata: food prices behind the rise"]
  }
};
