// English version of the core curriculum (ideas.js). Same structure, same icons, scenes and event keys
// (see / items stay identical because they point at events in data.js). Loaded by i18n.js only when the
// app runs in English; ideas.js then swaps these in before merging into LEARN.
window.IDEAS_EN = {
  lens: "Who is affected, and what happens next?",
  lensNote: "This question follows the spirit of Henry Hazlitt's Economics in One Lesson (1946): judge an economic policy by its long-run effects and its impact on every group, not only by its immediate effect on one group.",
  list: [
    { n: 1, id: "i1", title: "Prices", name: "Prices", icon: "shopping-cart", unit: "u41",
      line: "A price is a tug-of-war between people who want to buy and people who want to sell.",
      ask: "Why do chili prices suddenly shoot up?" },
    { n: 2, id: "i2", title: "Money", name: "Money", icon: "coins", unit: "u42",
      line: "Money has value because people trust it and its supply is kept in check.",
      ask: "Why do prices keep rising every year?" },
    { n: 3, id: "i3", title: "Interest & Risk", name: "Interest and risk", icon: "percent", unit: "u43",
      line: "A return is payment for waiting and for carrying risk.",
      ask: "Why is a promise of big profits suspicious?" },
    { n: 4, id: "i4", title: "Debt & Trust", name: "Debt and trust", icon: "landmark", unit: "u44",
      line: "Debt magnifies gains and losses; banks stand on trust.",
      ask: "How can a bank collapse in a single day?" },
    { n: 5, id: "i5", title: "Government", name: "Government", icon: "building-2", unit: "u45",
      line: "Governments tax, spend and set the rules: they can help, and they can get it wrong.",
      ask: "Why does the government control fuel prices?" },
    { n: 6, id: "i6", title: "A Connected World", name: "A connected world", icon: "ship", unit: "u46",
      line: "Goods and money flow between countries; a decision abroad can be felt at the corner store.",
      ask: "Why does the rupiah weaken?" },
    { n: 7, id: "i7", title: "Productivity", name: "Productivity", icon: "factory", unit: "u47",
      line: "Long-run prosperity comes from producing more with the same effort.",
      ask: "Why are some countries rich and others poor?" }
  ]
};

window.LEARN_IDEAS_EN = [
  // ---------------------------------------------------------------- prologue
  { id: "u40", title: "The Big Picture", icon: "map",
    desc: "A map of seven ideas that explain most economic news, plus one question to always carry with you.",
    lessons: [
      { id: "u40l1", title: "Seven ideas on one map", icon: "map",
        goal: "Look back at everything you've learned, in seven ideas.",
        recap: ["Seven ideas: prices, money, interest and risk, debt, government, the world, and productivity.", "One question: who is affected, and what happens next?", "Events in history are examples of the same ideas."],
        steps: [
          { t: "card", title: "Look back", art: "newspaper", text: ["When you started, words like inflation, interest and exchange rate may have sounded strange. Now you know what they mean.", "Let's put it all on one map."] },
          { t: "card", title: "Seven ideas", art: "map", text: ["Everything you've learned fits into one of these seven ideas:"], num: true, list: [["shopping-cart", "Prices", "The tug-of-war between buyers and sellers."], ["coins", "Money", "It has value because everyone trusts it."], ["percent", "Interest and risk", "A reward for waiting, and for daring to lose."], ["landmark", "Debt and trust", "Debt makes wins and losses bigger."], ["building-2", "Government", "Taxes, spending and rules."], ["ship", "A connected world", "What happens far away is felt at home."], ["factory", "Productivity", "Making more in the same time."]] },
          { t: "match", q: "Which idea answers the question?", pairs: [["Why are chilies expensive after a bad harvest?", "Prices", "The tug-of-war between buyers and sellers."], ["Why can a paper note buy lunch?", "Money", "It has value because everyone trusts it."], ["Why does a bank give savers interest?", "Interest and risk", "A reward for waiting."], ["Why does interest in America move money in Indonesia?", "A connected world", "What happens far away is felt at home."]], why: "If you can answer these, you can already read a lot of economic news." },
          { t: "card", title: "One magic question", lead: "Who is affected, and what happens next?", art: "circle-help", text: ["You can use this question for any news story."], flow: { h: "Example: fuel is kept cheap", s: [["fuel", "The government pays part of the price so fuel stays cheap.", "key"], ["smile", "At first: drivers are happy.", "good"], ["receipt", "Next: it uses up a lot of the country's money.", "bad"], ["school", "There's less left for schools or roads.", "bad"]] } },
          { t: "pick", q: "Rice is forced to be sold very cheaply. Which question matters most?", opts: ["Who is affected, and what happens next?", "How many people are happy today?", "What color is the rice?"], why: "Buyers are happy today. But farmers may lose money and stop planting, and then the rice is gone." },
          { t: "tf", q: "The events in the History tab are examples of the ideas you've learned.", a: true, why: "The events differ, the ideas are the same. Open History and guess the idea." }
        ] }
    ] },

  // ---------------------------------------------------------------- 1. Prices
  { id: "u41", title: "Prices: The Essentials", icon: "shopping-cart",
    desc: "Why prices go up and down, and what happens when prices are forced.",
    lessons: [
      { id: "u41l1", title: "Why chilies get expensive", icon: "shopping-cart",
        goal: "Understand why prices go up and down.",
        recap: ["Many want it but there's little of it: the price goes up.", "There's plenty but few want it: the price goes down.", "High prices attract new sellers, and then the price comes down again."],
        steps: [
          { t: "card", title: "Tug-of-war", art: "scale", text: ["A price comes from a tug-of-war between buyers and sellers."], vs: { a: ["users", "Many buyers, few goods", "Buyers compete. The price goes up."], b: ["package", "Plenty of goods, few buyers", "Sellers compete. The price goes down."] }, ex: "Heavy rain ruins the chili plants. Few chilies reach the market, but people still want hot sauce. The price jumps." },
          { t: "pick", q: "Right before a big holiday, the price of beef goes up. Why?", opts: ["More people want to buy beef", "The cows get bigger", "People stop eating beef"], why: "Many more people want to buy, but there isn't more beef. Buyers compete and the price goes up." },
          { t: "card", title: "High prices call in sellers", art: "megaphone", text: ["A high price is like an announcement: people are looking for this!"], flow: { h: "The ups and downs of chili prices", s: [["trending-up", "Chili prices jump.", "key"], ["sprout", "Farmers want to grow more chilies."], ["truck", "Traders bring in chilies from other places."], ["trending-down", "A few months later the price comes down again.", "good"]] } },
          { t: "tf", q: "When the price of something goes way up, more people usually start selling it.", a: true, why: "Selling it earns more. As more sellers join, the price slowly comes down." },
          { t: "match", q: "What happens to the price?", pairs: [["The chili harvest fails", "Little to sell, price goes up"], ["All farmers harvest at once", "Plenty to sell, price goes down"], ["A new drink goes viral", "Many want it, price goes up"], ["The drink is no longer popular", "Few want it, price goes down"]], why: "Just look at two things: how much there is, and how many people want it." },
          { t: "blank", q: "Things that are ___ are usually expensive.", opts: ["scarce", "plentiful", "new"], why: "Air is everywhere, so it's free. Clean water in a desert can cost a lot." }
        ] },
      { id: "u41l2", title: "When prices are forced down", icon: "lock",
        goal: "Understand why forcing prices too low can make goods disappear.",
        recap: ["A price cap is a rule: you can't charge more than this.", "If the cap is too low, sellers lose money and stop selling.", "Adding more goods or helping people directly usually works better."],
        steps: [
          { t: "card", title: "Good intentions", lead: "When prices rise, the government sometimes makes a rule: you can't sell above this price. That's called a price cap.", art: "hand-heart", text: ["The goal is for everyone to afford it. But look what happens next."], flow: { h: "If the cap is too low", s: [["lock", "Sellers can't raise the price.", "key"], ["frown", "They lose money on every sale.", "bad"], ["package", "The goods are held back, or no longer made.", "bad"], ["users-round", "Empty shelves and long lines.", "bad"]] } },
          { t: "card", title: "Cooking oil, 2022", text: ["In early 2022, palm oil became expensive all over the world. Indonesia's government capped the price of cooking oil to keep it cheap.", "The result: cooking oil became hard to find. People stood in line for hours."], see: "Larangan ekspor minyak goreng dan CPO" },
          { t: "pick", q: "Cooking oil must be sold cheaply at home, but it's expensive abroad. What do sellers do?", opts: ["Sell it abroad", "Give it away for free", "Take a bath in it"], why: "Sellers look for the best price. The oil goes abroad, and at home it becomes scarce." },
          { t: "card", title: "A Roman emperor tried it too", lead: "In the year 301, the Roman emperor Diocletian capped the prices of over a thousand goods.", art: "scroll-text", text: ["Breaking the rule could mean death. Sellers still hid their goods and sold them in secret. In the end the rule was dropped."], see: "Dekret harga Diocletianus" },
          { t: "tf", q: "If the price is forced very low, the goods become easier to find.", a: false, why: "It's the other way around. More people want to buy, but sellers don't want to lose money. The goods disappear." },
          { t: "pick", q: "Rice gets expensive. Which one helps without making rice disappear?", opts: ["Giving money to struggling families", "Punishing rice sellers", "Forbidding people to eat rice"], why: "The families get help, and sellers still want to sell rice." }
        ] },
      { id: "u41l3", title: "Who is affected?", icon: "users",
        goal: "See who loses, who gains, and what happens next.",
        recap: ["When a price goes up, buyers lose and sellers gain.", "Effects that come later are often hidden.", "Always ask: who is affected, and what happens next?"],
        steps: [
          { t: "card", title: "One price, two feelings", art: "scale", text: ["Chili prices rise. Who is affected?"], vs: { a: ["frown", "Who loses", "Families and food stalls. Hot sauce gets expensive."], b: ["smile", "Who gains", "Farmers with a good chili harvest. They get paid more."] }, tip: "Almost every price change has two sides. Try to find both." },
          { t: "match", q: "Rice gets more expensive. Who feels what?", pairs: [["A family in the city", "Spends more on food"], ["A rice farmer", "Gets paid more"], ["A fried rice seller", "Earns less on each plate"]], why: "One event, three people, three different feelings." },
          { t: "card", title: "And then what happens?", art: "eye", text: ["The first effect is easy to see. The next ones are often hidden."], flow: { h: "Cooking oil is forced cheap", s: [["smile", "At first: buyers are happy.", "good"], ["package", "Then: the oil vanishes from shops.", "bad"], ["users-round", "Long lines everywhere.", "bad"], ["store", "Fried snack sellers can't work.", "bad"]] } },
          { t: "pick", q: "Taxi fares are forced very low. What could happen next?", opts: ["It gets hard to find a ride", "There are more rides", "The taxis go faster"], why: "The pay is too small, so some drivers quit. Passengers wait longer." },
          { t: "tf", q: "When a price goes up, everybody loses.", a: false, why: "Buyers lose, but sellers gain. A higher price also invites people to make more." },
          { t: "blank", q: "Always ask: who is affected, and what happens ___?", opts: ["next", "yesterday", "on the moon"], why: "What looks good today can cause trouble tomorrow." }
        ] }
    ] },

  // ---------------------------------------------------------------- 2. Money
  { id: "u42", title: "Money: The Essentials", icon: "coins",
    desc: "Why a piece of paper can buy food, and why prices rise every year.",
    lessons: [
      { id: "u42l1", title: "Money is a shared promise", icon: "handshake",
        goal: "Understand that money has value because everyone trusts it.",
        recap: ["Money has value because everyone accepts it.", "It can be coins, paper, or numbers on a phone.", "If trust is gone, money becomes worthless."],
        steps: [
          { t: "card", title: "Why paper can buy a meal", art: "banknote", text: ["A food seller will trade a meal for a $10 bill, sure that others will take that bill too.", "The government helps too: taxes must be paid in the country's own money, like dollars in America or rupiah in Indonesia."], tip: "Money is a shared promise. As long as everyone believes in it, it works." },
          { t: "card", title: "Three things money does", art: "arrow-left-right", text: ["Money helps us in three ways:"], list: [["arrow-left-right", "To pay", "No more swapping goods."], ["tag", "To set prices", "Everything can be compared: a book is $15, a bowl of noodles $10."], ["piggy-bank", "To save", "Use it later, when you need it."]] },
          { t: "pick", q: "What gives money its value?", opts: ["People trust it and accept it", "It has a nice picture", "The paper is made of gold"], why: "Money works because everyone trusts that others will accept it too." },
          { t: "tf", q: "The number in your bank app is money too, even though it isn't paper.", a: true, why: "You can pay with that number, just like paper. Today most money is just numbers." },
          { t: "card", title: "When trust disappears", lead: "When people stop trusting their money, they rush to swap it for goods.", art: "heart-crack", text: ["It happened in Germany in 1923, in Indonesia in the 1960s, and in Zimbabwe, Africa, in 2008. The money was still there, but almost nobody wanted to keep it."], see: "Hiperinflasi Zimbabwe" },
          { t: "blank", q: "Money works because of ___.", opts: ["trust", "gold", "paper"], why: "It can be coins, paper or numbers. What matters is that everyone trusts it." }
        ] },
      { id: "u42l2", title: "Why do prices keep rising?", icon: "trending-up",
        goal: "Know what inflation is, and why printing too much money makes prices rise.",
        recap: ["Inflation means prices in general keep rising.", "The same money buys less.", "If there's more money but not more goods, prices rise."],
        steps: [
          { t: "card", title: "Inflation", art: "trending-up", text: ["Inflation means prices go up over time. Not just one thing, but almost everything."], tip: "A little inflation is normal. It's dangerous when prices rise very fast." },
          { t: "card", title: "More money, same rice", art: "printer", text: ["Imagine an island with 100 sacks of rice. Then everyone gets twice as much money. There are still 100 sacks of rice."], calc: { h: "The price of one sack", rows: [["Before", "$10", "", "money on the island: $1,000"], ["After", "$20", "sum up bad", "money on the island: $2,000"]], note: "Twice the money, the same rice. The price roughly doubles too." } },
          { t: "pick", q: "The government prints lots of money, but there aren't more goods. What happens?", opts: ["Prices go up", "Everyone gets rich", "The goods multiply too"], why: "Everyone has more money, but they compete for the same goods." },
          { t: "card", title: "Indonesia, 1965", art: "printer", text: [], flow: { s: [["printer", "Early 1960s: Indonesia's government runs short of money and prints more.", "key"], ["trending-up", "Prices jump.", "bad"], ["banknote", "December 1965: an old 1,000-rupiah note is swapped for a new 1-rupiah note."], ["trending-up", "Prices still jump, because the printing goes on.", "bad"]] }, tip: "Swapping the notes doesn't help if the printing press keeps running.", see: "Redenominasi rupiah 1965" },
          { t: "order", q: "Three times money lost its value. Put them in order, oldest first", items: ["Hiperinflasi Jerman", "Redenominasi rupiah 1965", "Hiperinflasi Zimbabwe"], why: "Germany 1923, Indonesia 1965, Zimbabwe 2008. Decades apart, the same pattern: government spending covered by printing money." },
          { t: "tf", q: "Old notes are swapped for new ones, but the printing goes on. Prices will surely stop rising.", a: false, why: "The cause is still there: more and more money. That's what happened in Indonesia in 1965." }
        ] },
      { id: "u42l3", title: "Who loses when prices rise?", icon: "users",
        goal: "Know who loses from inflation, and who keeps prices from rising too fast.",
        recap: ["Who loses: people who keep cash in a piggy bank.", "Who gets some relief: people who owe money.", "A country's central bank tries to keep prices from rising too fast."],
        steps: [
          { t: "card", title: "Piggy banks and debts", art: "scale", text: ["Prices go up. Who loses, and who gets some relief?"], vs: { a: ["piggy-bank", "Cash in a piggy bank", "It once bought ten snacks. Now it buys eight."], b: ["hand-coins", "Someone who owes money", "The debt stays $100, while pay usually rises."] } },
          { t: "match", q: "Prices rise fast. Who feels what?", pairs: [["Someone with cash in a piggy bank", "Their money buys less"], ["Someone who owes money", "The debt feels lighter"], ["Someone who owns a house", "The house price rises too"]], why: "Things go up in price; cash in a piggy bank doesn't." },
          { t: "card", title: "The bank that watches prices", art: "landmark", text: ["Almost every country has a special bank that looks after the value of its money. People don't save there. In Indonesia it's called Bank Indonesia."], flow: { h: "When prices rise too fast", s: [["landmark", "That bank makes borrowing money cost more.", "key"], ["hand-coins", "People put off borrowing."], ["shopping-cart", "They shop less."], ["trending-down", "Prices rise more slowly.", "good"]] } },
          { t: "pick", q: "Who loses the most when prices rise fast?", opts: ["Someone who keeps all their money in a piggy bank", "Someone who owes money", "Someone who owns land"], why: "The cash doesn't grow, while all prices go up." },
          { t: "tf", q: "When prices rise slowly, it's easier to make plans.", a: true, why: "You can guess how much to save. If prices jump every day, that's hard." },
          { t: "blank", q: "In Indonesia, the bank that keeps prices from rising too fast is called Bank ___.", opts: ["Indonesia", "School", "Snack"], why: "Almost every country has a bank like this." }
        ] }
    ] },

  // ---------------------------------------------------------------- 3. Interest & risk
  { id: "u43", title: "Interest & Risk: The Essentials", icon: "percent",
    desc: "Why money today is worth more than money tomorrow, and why big profits always carry risk.",
    lessons: [
      { id: "u43l1", title: "Interest: paid for waiting", icon: "hourglass",
        goal: "Understand why interest exists, and how money can grow faster and faster.",
        recap: ["Interest is a reward for waiting.", "Leave the interest in, and it earns interest too.", "Unpaid debt grows the same way."],
        steps: [
          { t: "card", title: "Now or later?", art: "hourglass", text: ["Which would you pick?"], vs: { a: ["banknote", "$100 today", "You can use it right away."], b: ["hourglass", "$100 next year", "You have to wait."] }, post: ["Almost everyone picks today. So people who agree to wait ask for a little extra."], tip: "That extra for waiting is called interest." },
          { t: "pick", q: "Why does a bank give interest to people who save?", opts: ["Because their money is being lent to others", "Because it's a birthday gift", "Because the money is too heavy"], why: "You wait while others use your money. Interest is your reward." },
          { t: "card", title: "Interest earns interest too", art: "sprout", text: ["If you leave the interest in, it earns interest too. That's called compound interest."], calc: { h: "$1,000 at 6 percent a year", rows: [["Today", "$1,000"], ["After 12 years", "± $2,000", "up good"], ["After 24 years", "± $4,000", "sum up good"]], note: "6 percent means $6 for every $100." }, post: ["What helps the most is time."] },
          { t: "tf", q: "Debt you don't pay can also grow like a snowball.", a: true, why: "The interest is added to the debt, then charged interest again. So it's best to pay debt back quickly." },
          { t: "card", title: "The 72 trick", art: "calculator", text: ["Want to guess how long your money takes to double? There's a quick trick."], flow: { h: "How it works", s: [["calculator", "Take the number 72.", "key"], ["percent", "Divide it by the yearly interest."], ["calendar", "The answer is roughly how many years.", "good"]] }, calc: { h: "Example", rows: [["6 percent interest", "72 ÷ 6 = 12 years"], ["12 percent interest", "72 ÷ 12 = 6 years"]] }, tip: "It's only a quick guess, but it's close." },
          { t: "pick", q: "Interest is 8 percent a year. 72 divided by 8, so your money doubles in…", opts: ["About 9 years", "About 2 years", "About 30 years"], why: "72 ÷ 8 = 9. It's only an estimate, but it's close." },
          { t: "blank", q: "Interest is what you get for ___.", opts: ["waiting", "sleeping", "running"], why: "Savers wait. Borrowers pay so they can use the money sooner." }
        ] },
      { id: "u43l2", title: "Big profits, big risks", icon: "triangle-alert",
        goal: "Understand that a chance to win big always comes with risk.",
        recap: ["Risk means you might lose.", "The bigger the possible win, the bigger the risk.", "A promise of big, certain wins is a warning sign."],
        steps: [
          { t: "card", title: "Safe but small, big but risky", art: "hand-coins", text: ["Risk means you might lose. Compare two ways to use your money:"], vs: { a: ["shield-check", "Saving at a bank", "Almost no risk. The interest is small."], b: ["store", "Opening a shop", "You might earn a lot, or close down and lose."] }, post: ["If both earned just a little, nobody would take the risk."] },
          { t: "pick", q: "Which one is the riskiest?", opts: ["Using all your money to open a shop", "Saving at a bank", "Buying rice to eat"], why: "A shop can be busy, or it can be empty and close. Bank savings are protected." },
          { t: "card", title: "When it's too good", lead: "Someone promises to double your money for sure? Ask: if it's that easy, why do they need yours?", art: "triangle-alert", text: [], flow: { h: "How many scams work", s: [["megaphone", "The scammer promises big, certain wins.", "key"], ["users", "The first people are paid with the next people's money."], ["users-round", "So there must always be new people."], ["circle-x", "When no new people come, the money is gone.", "bad"]] } },
          { t: "card", title: "The digital money that crashed", lead: "In 2022, a digital money called UST promised about 20 percent interest a year.", art: "trending-down", text: ["That was far more than any bank paid. Once people had doubts, everyone rushed to sell. Within about a week it was worth almost nothing."], see: "Terra-LUNA runtuh" },
          { t: "tf", q: "If someone promises big wins for sure, we should be suspicious.", a: true, why: "Big wins always come with risk. Anyone who says there's none is hiding something." },
          { t: "match", q: "Match each with what it's like", pairs: [["Saving at a bank", "Safe, small interest"], ["Opening a shop", "You might win or lose"], ["A promise to double your money for sure", "A warning sign"]], why: "The bigger the possible win, the bigger the risk. Big and certain doesn't exist." }
        ] },
      { id: "u43l3", title: "When interest rates rise", icon: "users",
        goal: "See who gets hit when rates rise, and what happens next.",
        recap: ["When rates rise, savers are happy and borrowers struggle.", "Stock prices tend to fall, because saving looks better.", "Rates go up to slow prices down. The side effect: business can slow too."],
        steps: [
          { t: "card", title: "The economy's brake", art: "gauge", text: ["When prices rise too fast, the central bank raises interest rates. Borrowing costs more, people spend less, and prices slow down."], tip: "The brake works, but it has a cost. Businesses that live on loans struggle too." },
          { t: "card", title: "Bitter medicine", art: "thermometer", text: ["In the late 1970s, US prices rose more than 10 percent a year. Paul Volcker, head of the US central bank, raised rates to nearly 20 percent.", "Prices stopped racing. But the US economy shrank, which is called a recession. Countries that owed dollars suffered too."], see: "Volcker menaikkan suku bunga", tip: "The US central bank is called the Federal Reserve, or the Fed." },
          { t: "match", q: "Interest rates jump. Who feels what?", pairs: [["People who save at a bank", "Earn more interest"], ["People whose home loan rate can change", "Pay more each month"], ["New companies living on investors' money", "Find it harder to raise money"], ["Stock owners", "Often see prices fall"]], why: "Savers are happy, borrowers get squeezed. One decision, many effects." },
          { t: "card", title: "2022: felt all the way to Jakarta", art: "network", text: ["In 2022, US prices were racing again. The Fed raised rates at the fastest pace in 40 years."], flow: { s: [["landmark", "Its rate goes from almost zero to above 5 percent in 16 months.", "key"], ["circle-dollar-sign", "Money moves to the US. The dollar rises, the rupiah weakens.", "bad"], ["landmark", "Indonesia's central bank raises its rate too."], ["trending-down", "Stocks of Indonesian apps like GoTo and Bukalapak fall far below their first price.", "bad"]] }, see: "The Fed menaikkan bunga tercepat dalam 40 tahun" },
          { t: "pick", q: "Why do stock prices often fall when interest rates rise?", opts: ["Keeping money in a bank looks better", "Companies aren't allowed to sell", "The stock exchange closes"], why: "Some people move their money to the bank. Companies also pay more interest on their debt." },
          { t: "tf", q: "Raising interest rates can lower inflation without any side effects.", a: false, why: "There are side effects: loans cost more and business slows. Central banks always weigh both." }
        ] }
    ] },

  // ---------------------------------------------------------------- 4. Debt & trust
  { id: "u44", title: "Debt & Trust: The Essentials", icon: "landmark",
    desc: "Why debt can make you rich or bankrupt, and why a bank can collapse in a day.",
    lessons: [
      { id: "u44l1", title: "Debt is a magnifying glass", icon: "scale",
        goal: "Understand why debt makes both wins and losses bigger.",
        recap: ["Debt makes wins bigger, and losses bigger too.", "A small price drop can wipe out your own money.", "Even very smart people fall when they borrow too much."],
        steps: [
          { t: "card", title: "When the price goes up", art: "house", text: ["You buy a house for $500,000. $100,000 is your own money, the rest is borrowed from a bank. Then the house price goes up a little."], calc: { h: "The house goes up 10 percent", rows: [["House price now", "$550,000", "up"], ["Owed to the bank", "$400,000"], ["What's left for you", "$150,000", "sum up good"]], note: "The house rose only a little, but your $100,000 became $150,000." } },
          { t: "card", title: "When the price goes down", art: "search", text: ["Now the opposite: the house price falls. The debt doesn't."], calc: { h: "The house goes down 20 percent", rows: [["House price now", "$400,000", "down"], ["Owed to the bank", "$400,000"], ["What's left for you", "$0", "sum down bad"]], note: "The house is still worth a lot, but all of your own money is gone." }, tip: "Using debt to try to win bigger is called leverage." },
          { t: "pick", q: "You buy a food cart for $10,000: $2,000 is yours, $8,000 is borrowed. Its price drops to $8,000. How much is left for you?", opts: ["Nothing, zero", "$2,000", "$10,000"], why: "The cart sells for $8,000, and all of it goes to pay the debt." },
          { t: "tf", q: "Debt can make wins bigger, but it makes losses bigger too.", a: true, why: "Like a magnifying glass: it makes everything bigger, the good and the bad." },
          { t: "card", title: "Smart people fall too", lead: "In 1998, an American company called LTCM borrowed huge amounts to try to win big.", art: "brain", text: ["Two of its people had won a Nobel Prize. Even so, it lost 4.6 billion dollars in a few months."], see: "LTCM runtuh dan diselamatkan 14 bank" },
          { t: "blank", q: "Using debt to try to win bigger is called ___.", opts: ["leverage", "barter", "inflation"], why: "A lever turns a small push into a big move. It works both ways, up and down." }
        ] },
      { id: "u44l2", title: "Banks run on trust", icon: "landmark",
        goal: "Understand how a healthy bank can fall because people panic.",
        recap: ["Banks keep only a small part of our money on hand.", "When everyone takes money out at once, it's called a bank run.", "Today many countries protect savings if a bank closes. In Indonesia, an agency called LPS does it."],
        steps: [
          { t: "card", title: "The money is out and about", art: "piggy-bank", text: ["You already know: savings are lent to other people."], flow: { s: [["piggy-bank", "You save at a bank."], ["landmark", "The bank keeps a little for people who want cash."], ["house", "Most of it is lent out."], ["users-round", "All is well, as long as not everyone takes money out on the same day.", "key"]] }, tip: "Mochtar Riady, one of Indonesia's great bankers, says banking is a business of trust." },
          { t: "pick", q: "Why can't a bank pay everyone on the same day?", opts: ["The money is lent out to other people", "The bank is hiding the money", "The bank is on vacation"], why: "Loans are paid back bit by bit, so the money isn't all back yet." },
          { t: "card", title: "BCA bank, May 1998", lead: "In May 1998 there were riots in Indonesia. People got scared and rushed to take their money out of BCA.", art: "users-round", text: ["BCA was the country's biggest private bank back then. In the end the government stepped in and took it over."], see: "Kerusuhan Mei 1998 dan BCA diambil alih negara", tip: "When scared people all rush to take money out of a bank, it's called a bank run." },
          { t: "tf", q: "Even a healthy bank can fall if everyone panics.", a: true, why: "Its money is lent out. If everyone withdraws at once, the bank runs out." },
          { t: "card", title: "So guardians were created", art: "shield-check", text: ["After many bank runs, countries created guardians. If a bank closes, savers get their money back, up to a limit."], list: [["landmark", "America, 1933: FDIC", ""], ["shield-check", "Indonesia, 2005: LPS", "The country's deposit insurer."]], tip: "When people know their money is safe, they don't need to panic.", see: "LPS mulai menjamin simpanan" },
          { t: "blank", q: "When scared people all take money out of a bank, it's called a bank ___.", opts: ["run", "party", "holiday"], why: "Now it can happen by phone. In 2023, customers of one American bank pulled out 42 billion dollars in a day." }
        ] },
      { id: "u44l3", title: "Why do crises happen?", icon: "users",
        goal: "Recognize the steps of a crisis.",
        recap: ["Crises usually start when everyone borrows a lot.", "A small shock makes people panic.", "Often innocent people end up paying."],
        steps: [
          { t: "card", title: "A story that repeats", art: "repeat", text: ["A crisis is when the economy suddenly falls. Almost all of them follow the same steps."], flow: { s: [["sun", "Times are good. People dare to borrow a lot.", "good"], ["trending-up", "House and stock prices rise. Everyone feels smart."], ["zap", "Then comes a small shock.", "key"], ["trending-down", "People with big debts are forced to sell. Prices fall.", "bad"], ["users-round", "Others panic too.", "bad"]] } },
          { t: "card", title: "Indonesia, 1997", art: "landmark", text: ["In November 1997, the government closed 16 banks at once. Back then, nobody protected people's savings.", "People at other banks feared losing their money too and rushed to take it out. You already know the name: a bank run."], see: "16 bank dilikuidasi" },
          { t: "order", q: "Four bank crises, the same rhythm. Put them in order, oldest first", why: "London 1866, Jakarta 1997, New York 2008, California 2023. The method changed, from lines at the counter to withdrawals by app, but the panic is the same.", items: ["Bank Overend Gurney runtuh", "16 bank dilikuidasi", "Lehman Brothers bangkrut", "Silicon Valley Bank runtuh"] },
          { t: "match", q: "Many banks fall. Who pays which price?", pairs: [["Savers with no protection", "May lose their savings"], ["Everyone who pays taxes", "Help pay for the rescue"], ["Small businesses", "Can't borrow money"]], why: "That's why countries protect savings and watch the banks: so a crisis doesn't spread." },
          { t: "pick", q: "In 1997, 16 banks were closed. Why did people at other banks panic?", opts: ["Nothing protected their savings yet", "They wanted to buy ice cream", "The other banks were on holiday"], why: "If savings aren't protected, everyone wants to be first to take theirs out." },
          { t: "tf", q: "When a bank falls, only its owner loses.", a: false, why: "The government often steps in with tax money. So people who never borrowed end up paying too." }
        ] }
    ] },

  // ---------------------------------------------------------------- 5. Government
  { id: "u45", title: "Government: The Essentials", icon: "building-2",
    desc: "Where the government's money comes from, where it goes, and when government creates new problems.",
    lessons: [
      { id: "u45l1", title: "Where does a country get its money?", icon: "receipt",
        goal: "Know where a country's money comes from, and what it's used for.",
        recap: ["Most of a country's money comes from taxes.", "It pays for schools, roads, hospitals and more.", "If there isn't enough, it's called a deficit. The country usually borrows."],
        steps: [
          { t: "card", title: "You help pay", art: "receipt", text: ["Taxes are money everyone pays to the country. In Indonesia, they're the biggest source of the country's money."], list: [["shopping-cart", "When you shop", "The price in the store already includes tax."], ["wallet", "When you get paid", "Part of an adult's pay goes to tax."], ["pickaxe", "From the ground", "The country also earns from oil and mining."], ["hand-coins", "If it's still not enough", "The country borrows. The gap is called a deficit."]] },
          { t: "card", title: "What is it used for?", art: "route", text: ["Many things, such as:"], list: [["school", "Teachers and schools"], ["route", "Roads and bridges"], ["hospital", "Hospitals"], ["shield-check", "Police and the army"], ["hand-helping", "Helping poor families"], ["fuel", "Subsidies: making fuel and power cheaper"]], post: ["A subsidy means the country pays part of the price, so you pay less."], tip: "A country's money plan for the year is called its budget." },
          { t: "pick", q: "Where does most of a country's money come from?", opts: ["From taxes", "From gifts from other countries", "From winning a lottery"], why: "You help pay tax every time you shop." },
          { t: "match", q: "Match each with its meaning", pairs: [["Tax", "Money everyone pays to the country"], ["Subsidy", "The country pays part of the price"], ["Deficit", "Spending more than you have"], ["Budget", "The country's money plan for a year"]], why: "You'll hear these four words in news about the country." },
          { t: "tf", q: "If a country spends more than it has, it usually borrows.", a: true, why: "The gap is called a deficit. It can borrow by selling bonds." },
          { t: "blank", q: "Spending more than you have is called a ___.", opts: ["deficit", "profit", "saving"], why: "People can have one too: $5 of pocket money, $7 of spending." }
        ] },
      { id: "u45l2", title: "When the government helps", icon: "shield-check",
        goal: "Know when a government can help, and how.",
        recap: ["Governments do what's hard to do alone, like roads.", "Cash given straight to poor families is called cash aid.", "Watchdogs protect us from cheats."],
        steps: [
          { t: "card", title: "Hard to do alone", art: "building-2", text: ["Some things work better when the government does them:"], list: [["route", "Roads", "Everyone uses them."], ["shield-check", "Safety", "Police and the army."], ["gavel", "Rules of the game", "In Indonesia, OJK watches the banks and KPPU makes sure sellers compete fairly."], ["landmark", "Savings", "In Indonesia, LPS pays you back if a bank closes."]] },
          { t: "card", title: "Direct help, 2005", art: "hand-helping", text: ["Indonesia's government used to pay part of the price of fuel to keep it cheap. In time it cost too much."], calc: { h: "Fuel prices go up, 2005", rows: [["One liter, before", "Rp2,400"], ["One liter, after", "Rp4,500", "up bad"], ["Help for each poor family", "Rp100,000", "good", "every month, about $10 then"]] }, tip: "In Indonesia this cash aid is called BLT.", see: "Harga BBM naik 2005 dan BLT" },
          { t: "pick", q: "Why is cash aid fairer than making fuel cheap for everyone?", opts: ["The money reaches families in need", "Because fuel smells", "Because the money never runs out"], why: "If fuel is cheap for everyone, people with many cars get the most." },
          { t: "tf", q: "Indonesia's OJK and KPPU are there to protect buyers and savers.", a: true, why: "OJK watches banks, KPPU watches sellers. If someone cheats, they step in." },
          { t: "match", q: "Four guardians in Indonesia. Match each with its job", pairs: [["LPS", "Pays back savings if a bank closes"], ["Bank Indonesia", "Looks after the country's money, the rupiah"], ["OJK", "Watches the banks"], ["KPPU", "Keeps sellers competing fairly"]], why: "These four guardians work every day, even if you rarely see them." },
          { t: "blank", q: "Giving money straight to poor families is called ___.", opts: ["cash aid", "a bank run", "a cartel"], why: "It goes directly to the people who need it most." }
        ] },
      { id: "u45l3", title: "When the government gets it wrong", icon: "triangle-alert",
        goal: "See when a government's choice creates new problems.",
        recap: ["Printing money and capping prices feel easy, but they have a cost.", "Often other people pay that cost.", "Always ask: what happens next?"],
        steps: [
          { t: "card", title: "Shortcuts", art: "zap", text: ["When money is short, raising taxes makes people unhappy. So shortcuts look tempting:"], list: [["printer", "Printing money", "Then prices go up."], ["lock", "Capping prices", "Then goods vanish from shops."], ["hand-coins", "Borrowing nonstop", "Then debt and interest pile up."]], ex: "Indonesia tried it in the 1960s. Money was printed nonstop, and prices went wild." },
          { t: "card", title: "The tax that never left", art: "receipt", text: [], flow: { h: "Income tax in Britain", s: [["swords", "1799: created to pay for a war.", "key"], ["circle-x", "1816: the war was over and the tax was dropped."], ["receipt", "1842: it came back, and it's still here today."]] }, tip: "Things meant to be temporary sometimes last forever.", see: "Pitt memperkenalkan pajak penghasilan" },
          { t: "pick", q: "A country prints lots of money to cover its deficit. What happens next?", opts: ["Prices go up", "All debt simply vanishes", "Things get cheaper"], why: "More money, but no more goods. Everyone pays for it through higher prices." },
          { t: "match", q: "What happens afterward?", pairs: [["Prices forced too low", "Goods vanish from shops"], ["Too much money printed", "Prices go up"], ["Borrowing nonstop", "Debt and interest pile up"]], why: "They all feel nice at first. The cost comes later." },
          { t: "tf", q: "Everything a government does is bad.", a: false, why: "Protecting savings and giving cash aid help many people. So look at the effects, one by one." },
          { t: "blank", q: "When you hear about a new rule, ask: who is affected, and what happens ___?", opts: ["next", "yesterday", "in a dream"], why: "What feels nice today can cost a lot later. What feels hard today can turn out well." }
        ] }
    ] },

  // ---------------------------------------------------------------- 6. A connected world
  { id: "u46", title: "A Connected World: The Essentials", icon: "ship",
    desc: "Why the rupiah rises and falls, and how decisions abroad are felt at the corner store.",
    lessons: [
      { id: "u46l1", title: "Money has a price too", icon: "banknote",
        goal: "Understand exchange rates, and what happens when a currency gets weaker.",
        recap: ["An exchange rate is the price of one country's money in another's.", "A weaker rupiah means dollars cost more.", "Goods from abroad then cost more too."],
        steps: [
          { t: "card", title: "The price of one dollar", art: "circle-dollar-sign", text: ["You can buy other countries' money, just like chilies. Its price is called the exchange rate.", "For example, one US dollar costs Rp16,000. Rp is short for rupiah, the money used in Indonesia."], tip: "When dollars cost more, people say the rupiah got weaker. When they cost less, it got stronger." },
          { t: "card", title: "Who needs dollars?", art: "arrow-left-right", text: ["The price moves in a tug-of-war, just like chilies:"], vs: { a: ["shopping-cart", "Who needs dollars", "People buying from abroad: wheat, oil, phones."], b: ["ship", "Who brings dollars", "People selling abroad: coffee, palm oil. Tourists too."] }, tip: "If more people need dollars, dollars get expensive and the rupiah weakens." },
          { t: "pick", q: "The rupiah gets weaker. Who is happy?", opts: ["Someone selling coffee abroad", "Someone selling phones from abroad", "Someone planning a trip to America"], why: "They're paid in dollars. Now each dollar turns into more rupiah." },
          { t: "match", q: "What happens to dollars in Indonesia?", pairs: [["Many foreign tourists arrive", "Dollars come in"], ["Indonesia buys oil from abroad", "Dollars go out"]], why: "Dollars coming in make the rupiah stronger. Dollars going out make it weaker." },
          { t: "tf", q: "Instant noodles are made in Indonesia, so the dollar doesn't affect their price.", a: false, why: "Noodles are made of wheat, and almost all of Indonesia's wheat is bought abroad with dollars." },
          { t: "blank", q: "The price of one dollar in rupiah is called the ___.", opts: ["exchange rate", "tax", "interest"], why: "It changes every day, like prices in a market." }
        ] },
      { id: "u46l2", title: "Far away, felt at home", icon: "network",
        goal: "See how events in other countries travel.",
        recap: ["Money moves to countries that pay higher interest.", "When money leaves Indonesia, the rupiah weakens.", "Fear can spread from one country to another."],
        steps: [
          { t: "card", title: "Money likes to move", lead: "Rich people and big companies put their money in countries where it earns more.", art: "globe", text: [], flow: { h: "When interest in America goes up", s: [["percent", "Keeping money in America looks better.", "key"], ["plane", "Some money leaves Indonesia."], ["circle-dollar-sign", "Many people want dollars."], ["trending-down", "The rupiah weakens.", "bad"]] } },
          { t: "card", title: "Fear can spread", art: "plane", text: [], flow: { h: "Asia, 1997", s: [["flag", "July 1997: Thailand's money suddenly loses value.", "key"], ["users-round", "People fear its neighbors are next and rush to pull their money out."], ["globe", "Indonesia, Malaysia and South Korea are hit too.", "bad"], ["hand-coins", "Many Indonesian companies owe dollars. The rupiah falls and their debts become huge.", "bad"]] }, see: "Krisis Asia dimulai di Thailand" },
          { t: "pick", q: "An Indonesian company owes 1 million dollars. The rupiah falls. What happens?", opts: ["It needs more rupiah to pay it back", "The debt disappears", "The debt gets lighter"], why: "It still owes 1 million dollars. But each dollar now costs far more." },
          { t: "order", q: "Three crises when foreign money fled. Put them in order, oldest first", why: "Latin America 1982, Asia 1997, Turkey 2018. All three had lots of dollar debt when foreign money turned around.", items: ["Krisis utang Amerika Latin", "Krisis Asia dimulai di Thailand", "Krisis lira Turki"] },
          { t: "tf", q: "Trouble in one country can spread to its neighbors.", a: true, why: "That's what happened in 1997. It began in Thailand and reached Indonesia." },
          { t: "blank", q: "When interest in America jumps, the rupiah usually gets ___.", opts: ["weaker", "stronger", "lost"], why: "Money leaves to look for higher interest. It happened again in 2022." }
        ] },
      { id: "u46l3", title: "Why do countries trade?", icon: "ship",
        goal: "Understand why countries trade, and who pays a tariff.",
        recap: ["Each country makes what it does best, then they trade.", "Goods get cheaper, but some workers lose out.", "A tariff is a tax on goods from abroad. Mostly the buyers at home pay it."],
        steps: [
          { t: "card", title: "Every country is good at something", art: "ship", text: ["No country can easily make everything by itself."], vs: { a: ["pickaxe", "Indonesia", "Has lots of palm oil, coffee and coal."], b: ["plane", "Other countries", "Are better at making planes or cars."] }, tip: "Selling to other countries is called exporting. Buying from them is called importing." },
          { t: "card", title: "But some people lose", art: "factory", text: ["Goods from abroad are often cheaper. Buyers are happy.", "But factories at home that can't compete may close, and their workers must find new jobs."], tip: "That's why some countries set a tariff: a tax on goods from abroad." },
          { t: "card", title: "US tariffs, 2025", art: "ship", text: ["In April 2025, President Trump announced tariffs on goods from almost every country."], calc: { h: "Tariff on Indonesian goods", rows: [["April 2025, announced", "32 percent", "bad"], ["July 2025, after talks", "19 percent", "down good"]], note: "Stock prices fell around the world. In 2026, America's top court struck these tariffs down." }, see: "Tarif 'Liberation Day' Trump" },
          { t: "match", q: "America puts a tariff on shoes from abroad. Who feels what?", pairs: [["Shoppers in America", "Shoes cost more"], ["Shoe factories in America", "They have fewer rivals"], ["Shoe factories in Indonesia", "They may get fewer orders"]], why: "One tariff, three different effects." },
          { t: "pick", q: "Who ends up paying most of a tariff?", opts: ["Buyers in the country that sets it", "The country that sells the goods", "Nobody"], why: "The tariff is paid when goods come in. Then the price in the shops goes up." },
          { t: "tf", q: "If every country sets high tariffs on the others, world trade can drop sharply.", a: true, why: "It happened in the 1930s. America set high tariffs, others hit back, and everybody lost." }
        ] }
    ] },

  // ---------------------------------------------------------------- 7. Productivity
  { id: "u47", title: "Productivity: The Essentials", icon: "factory",
    desc: "Where long-run prosperity comes from, and how technology reshapes jobs.",
    lessons: [
      { id: "u47l1", title: "Why are some countries rich?", icon: "sprout",
        goal: "Understand why some countries are richer.",
        recap: ["Countries get rich when people can make more in the same time.", "That's called productivity.", "What helps: tools, roads, schools and fair rules."],
        steps: [
          { t: "card", title: "Two farmers, one hour", art: "tractor", text: ["Two farmers work equally hard. What they get done is very different."], vs: { a: ["sprout", "With a hoe", "Finishes a small patch."], b: ["tractor", "With a tractor", "Finishes many times more."] }, tip: "How much you can make in an hour is called productivity." },
          { t: "card", title: "What helps?", art: "rocket", text: ["People can make more when they have:"], list: [["wrench", "Good tools", "From tractors to computers."], ["route", "Roads and electricity", "So goods arrive fast and machines can run."], ["graduation-cap", "Schools", "So people know how to use the tools."], ["gavel", "Fair rules", "So people dare to start a business."]], ex: "In the 1960s South Korea was among the poorer countries. Today its cars and phones are used all over the world." },
          { t: "pick", q: "What makes a country rich over the long run?", opts: ["Its people can make more in the same time", "Printing as much money as possible", "Its prices are high"], why: "Printing money doesn't create goods. Tools, schools and smart work do." },
          { t: "tf", q: "If workers can make more in an hour, their pay tends to rise over time.", a: true, why: "A baker who can make 100 loaves a day is worth more than one who can make only 10." },
          { t: "match", q: "Match each with an example", pairs: [["Good tools", "A tractor"], ["Roads and electricity", "A highway"], ["Schools", "Learning to be a welder"], ["Fair rules", "Business promises must be kept"]], why: "They all need each other. A great machine is useless if nobody can use it." },
          { t: "blank", q: "How much you can make in an hour is called ___.", opts: ["productivity", "inflation", "tax"], why: "It's not about working longer, but working in a better way." }
        ] },
      { id: "u47l2", title: "When machines take over jobs", icon: "factory",
        goal: "See what happens to jobs when new machines arrive.",
        recap: ["New machines make things cheaper.", "Some jobs disappear, and new ones appear.", "People who learn the new tools are usually better prepared."],
        steps: [
          { t: "card", title: "The weaving machine", art: "hammer", text: ["About 200 years ago in England, machines began to weave cloth. They were far faster, so many weavers lost their work.", "Some angry weavers broke the machines at night. They were called Luddites."], see: "Kaum Luddite merusak mesin tenun", tip: "Cloth became much cheaper. But the weavers weren't the happy ones." },
          { t: "card", title: "Ford's car factory", art: "factory", text: ["In 1913, Ford's factory moved the cars past the workers. Each person did just one part. It was so much faster!", "But the work was boring and many quit. In 1914 Ford roughly doubled their pay, and they stayed."], see: "Ford menggaji lima dolar sehari" },
          { t: "tf", q: "When new machines arrive, some jobs disappear and new ones appear.", a: true, why: "There were once no truck drivers or app makers. But those who lose a job aren't always the ones who get the new one." },
          { t: "card", title: "Now it's AI's turn", art: "cpu", text: ["New machines spread faster and faster."], vs: { a: ["factory", "Steam engine", "Took decades to spread."], b: ["cpu", "ChatGPT", "Used by about 100 million people within two months."] }, post: ["Machines used to help our muscles. AI helps with thinking, like writing and calculating. Nobody knows yet how the story ends."], see: "ChatGPT dirilis" },
          { t: "order", q: "From the steam engine to AI. Put them in order, oldest first", why: "Watt's steam engine 1769, the Luddites 1811, Ford's assembly line 1913, ChatGPT 2022. The gaps between waves of technology keep shrinking.", items: ["James Watt mematenkan mesin uap baru", "Kaum Luddite merusak mesin tenun", "Ban berjalan pertama di pabrik Ford", "ChatGPT dirilis"] },
          { t: "pick", q: "A new machine arrives. Who is usually best prepared?", opts: ["Those who learn to use it", "Those who pretend it isn't there", "Those who break it"], why: "Then and now, people who learn the new tool usually find work more easily." }
        ] },
      { id: "u47l3", title: "Reading the 1998 crisis", icon: "map",
        goal: "Use the seven ideas to understand one big event.",
        recap: ["Big events usually involve many ideas at once.", "Productivity decides the long road.", "Take the question to every story: who is affected, and what next?"],
        steps: [
          { t: "card", title: "The road uphill", art: "mountain", text: ["An economy is like cycling uphill. The better we get at making things, the higher we climb.", "But there are bumps along the way:"], list: [["shopping-cart", "Prices jump"], ["coins", "Too much money is printed"], ["percent", "Interest goes up"], ["landmark", "Debt and panic"], ["building-2", "Government mistakes"], ["ship", "Events in other countries"]] },
          { t: "card", title: "The 1998 crisis", art: "map", text: ["In 1998 Indonesia hit many bumps at once:"], list: [["percent", "Interest and risk", "Companies borrowed dollars because the interest was lower."], ["ship", "A connected world", "Fear spread to Indonesia from Thailand."], ["landmark", "Debt and trust", "Dollar debts swelled, and there were bank runs."], ["building-2", "Government", "The government closed 16 banks, and people panicked more."], ["coins", "Money and prices", "Prices jumped."], ["factory", "Productivity", "It took years to grow again."]] },
          { t: "match", q: "Which idea fits each event?", pairs: [["Indonesia, 2022: cooking oil vanishes from shops", "Prices", "The tug-of-war between buyers and sellers."], ["Indonesia, 1965: Rp1,000 becomes Rp1", "Money", "It has value because everyone trusts it."], ["Indonesia, 1998: everyone lines up at BCA bank", "Debt and trust", "Banks run on trust."], ["US tariffs, 2025", "A connected world", "What happens far away is felt at home."]], why: "You've met all four of these events. Now you know the idea behind each one." },
          { t: "pick", q: "News: 'Fuel prices go up next week.' What's the most useful first question?", opts: ["Who is affected, and what happens next?", "Who wrote the story?", "What color is fuel?"], why: "Drivers are affected first. Then delivery costs rise, and vegetables may get pricier too." },
          { t: "tf", q: "A big event can usually be explained with just one idea.", a: false, why: "Several ideas almost always work together, as in the 1998 crisis." },
          { t: "card", title: "You have the map now", art: "rocket", text: ["Congratulations! You've finished the basics.", "The next lessons are a bit harder, but they all build on what you know."], tip: "No need to memorize it all. Just take the question to every news story.", anim: "none" }
        ] }
    ] }
];

window.LEARN_IDEAS_WHY_EN = {
  u40l1: "You've learned a lot. It turns out it all fits into just seven ideas.",
  u41l1: "Prices of chilies, concert tickets and snacks go up and down all the time. Here you'll learn to guess why.",
  u41l2: "Sometimes the government forbids prices from rising. The intention is good, but goods can vanish from the shops.",
  u41l3: "When a price goes up, some people are sad and some are happy. Here you'll learn to see both.",
  u42l1: "You use money every day. Once you know where its value comes from, you'll also see how it can become worthless.",
  u42l2: "Your grandparents could once buy a snack with a single coin. Today it buys nothing. Here's why.",
  u42l3: "Money in a piggy bank stays the same, but buys less. Who else loses, and who gains?",
  u43l1: "Money can grow by itself if you're patient. Debt can grow by itself too, if you ignore it.",
  u43l2: "Scammers love to promise big, certain wins. One simple rule can protect you.",
  u43l3: "One number changes in Washington or Jakarta, and millions of wallets feel it. Who's happy, who's hurting?",
  u44l1: "With debt, people can win fast. With the same debt, they can lose everything.",
  u44l2: "If everyone takes their money out on the same day, any bank can run out. It has happened in Indonesia.",
  u44l3: "A crisis is when the economy suddenly falls. The story is almost always similar, so we can learn to spot it.",
  u45l1: "Roads, schools and hospitals cost money. It turns out you help pay for them.",
  u45l2: "Some things are hard to do alone. That's where a government can help.",
  u45l3: "Good intentions aren't enough. A rule that sounds great can turn out badly.",
  u46l1: "When the dollar gets expensive, phones and even instant noodles cost more in Indonesia. How come?",
  u46l2: "A decision in America can raise prices at a small shop in Indonesia. Here's how.",
  u46l3: "Your phone may come from one country and your coffee from another. Why is that?",
  u47l1: "Why is pay so much higher in some countries than in others? It's not because they print more money.",
  u47l2: "Machines once replaced weavers. Now AI is starting to do office work. The stories are alike.",
  u47l3: "Here's a little test: Indonesia's biggest crisis, read with everything you've learned."
};

window.LEARN_IDEAS_BUILD_EN = {
  u40l1: { t: "build", q: "What's the magic question when you read the news?", a: "Who is affected, and what happens next?", fix: 4, x: ["why"], why: "First find who is affected, then guess what follows." },
  u41l1: { t: "build", q: "When does the price of something go up?", a: "Prices go up when many people want few goods.", fix: 4, x: ["sell"], why: "Buyers compete for the few goods there are, so the price goes up." },
  u41l2: { t: "build", q: "What happens when prices are forced too low?", a: "Prices forced too low make goods disappear.", fix: 3, x: ["cheaper"], why: "Sellers don't want to lose money, so they hold goods back or stop making them." },
  u41l3: { t: "build", q: "What does a rising price tell us?", a: "A rising price tells us something is getting scarce.", fix: 5, x: ["cheap"], why: "It tells sellers to bring more, and buyers to use less." },
  u42l1: { t: "build", q: "Why does money have value?", a: "Money has value because everyone will accept it.", fix: 4, x: ["gold"], why: "Not because of the paper or gold, but because everyone will accept it." },
  u42l2: { t: "build", q: "What does inflation do?", a: "Inflation makes the same money buy less.", fix: 3, x: ["more"], why: "The money stays the same, prices go up. So you can buy less." },
  u42l3: { t: "build", q: "Who does inflation hurt?", a: "Inflation hurts people who keep cash at home.", fix: 4, x: ["borrow"], why: "Their cash doesn't grow when prices rise." },
  u43l1: { t: "build", q: "What's special about compound interest?", a: "Compound interest makes money grow faster and faster.", fix: 4, x: ["slower"], why: "The interest earns interest too, so it speeds up over time.", alt: ["Compound interest makes money grow faster and faster."] },
  u43l2: { t: "build", q: "What's the sign of a scam?", a: "A promise of big wins for sure is a warning sign.", fix: 7, x: ["safe"], why: "Big wins always carry risk. If someone says it's certain, be careful." },
  u43l3: { t: "build", q: "Why do central banks raise interest rates?", a: "Central banks raise interest rates to slow inflation.", fix: 4, x: ["boost"], why: "Higher rates make people prefer saving and borrow less. Spending slows, and price rises are held back." },
  u44l1: { t: "build", q: "When does debt become dangerous?", a: "The bigger the debt, the easier you lose it all.", fix: 5, x: ["smaller"], why: "With a big debt, even a small price drop wipes out your own money." },
  u44l2: { t: "build", q: "How much of our money does a bank keep?", a: "Banks keep only a small part of our money.", fix: 5, x: ["large"], why: "Most of it is lent to other people." },
  u44l3: { t: "build", q: "Where do crises usually start?", a: "Most crises start with too much debt.", fix: 3, x: ["saving"], why: "When times are good, people borrow a lot. Then even a small shock knocks them over." },
  u45l1: { t: "build", q: "What's the biggest source of a country's money?", a: "Most of a country's money comes from taxes.", fix: 4, x: ["gifts"], why: "There's also income from oil and mining, and loans if it's not enough." },
  u45l2: { t: "build", q: "What kind of help doesn't make goods disappear?", a: "Direct cash helps without making goods disappear.", fix: 3, x: ["cheap"], why: "Prices aren't forced down, so sellers still want to sell." },
  u45l3: { t: "build", q: "When can a government get it wrong?", a: "Governments go wrong when they print too much money.", fix: 5, x: ["little"], why: "There's more money but not more goods, so prices rise." },
  u46l1: { t: "build", q: "What happens when the rupiah gets weaker?", a: "A weaker rupiah makes goods from abroad expensive.", fix: 5, x: ["cheap"], why: "You need more rupiah to buy one dollar." },
  u46l2: { t: "build", q: "What happens when interest in America goes up?", a: "When interest in America goes up, the rupiah usually weakens.", fix: 6, x: ["grows"], why: "Money moves to America, so many people want dollars." },
  u46l3: { t: "build", q: "What's good about countries trading?", a: "Trade makes goods cheaper and gives more choice.", fix: 5, x: ["fewer"], why: "Each country makes what it does best, then they trade." },
  u47l1: { t: "build", q: "What makes pay keep rising?", a: "Pay can rise when workers make more.", fix: 4, x: ["less"], why: "The more they make in an hour, the more they can be paid." },
  u47l2: { t: "build", q: "What do new machines do to prices?", a: "New machines make things a lot cheaper.", fix: 4, x: ["slower"], why: "Things can be made faster, and more of them." },
  u47l3: { t: "build", q: "What keeps an economy climbing over time?", a: "Productivity keeps the economy climbing over time.", fix: 3, x: ["falling"], why: "Bumps only shake us. Getting better at making things is what moves us up." }
};
