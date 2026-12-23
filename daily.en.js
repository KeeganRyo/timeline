// Today's Read dalam bahasa Inggris untuk berita yang belum punya bagian "en" di daily.js, dikunci dengan id berita.
// Berita baru dari pipeline (scripts/daily/draft.mjs) membawa terjemahannya sendiri di bagian "en".
// Bentuknya sama dengan daily.js, tapi hanya teksnya (ikon, sumber, dan judul kejadian tetap diambil dari daily.js).
// Dimuat i18n.js hanya di mode Inggris.
window.DAILY_EN = {
  "d20261222-harga-bbm": {
    title: "Pertalite and Solar prices held until the end of 2026, no decision yet for 2027",
    lead: "Almost everyone who rides a motorbike, drives or takes public transport feels it if subsidized fuel prices change next year.",
    what: [
      "On December 18, 2026, Energy Minister Bahlil Lahadalia announced that the government will keep subsidized fuel prices from rising until December 31, 2026. For 2027, the minister asked for time, because the Energy Ministry is still working out what the state can afford together with the Finance Ministry.",
      "According to CNBC Indonesia, prices at Pertamina stations in Jakarta have not changed since December 1, 2026 and still applied on December 22: Pertalite (subsidized gasoline) at Rp10,000 per liter and subsidized Solar (diesel) at Rp6,800. Pertamax, which is not subsidized, costs Rp15,950.",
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
        ["The state budget", "According to CNBC, the government had paid Rp388 trillion in energy subsidies and compensation by November 2026. That money can't be used for anything else."],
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
    title: "Bank Indonesia raises its key interest rate to 6.25%",
    lead: "Loan and savings rates could follow over the next few months.",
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
    title: "QRIS can now be used to pay in Hong Kong",
    lead: "Pay with an app abroad, without having to change cash first.",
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
    title: "Inflation was 3.01% in November, but prices dipped slightly this month",
    lead: "Two numbers, two questions: compared with last year, and compared with last month.",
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
