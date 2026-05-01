// Simon's Hebrew — Intermediate-to-Advanced Vocabulary Database
// Modern Israeli Hebrew, organized by topic
// Focus: picking the right word in context (similar words & usage notes)

const TOPICS = {
  business: {
    name: "Business & Work",
    nameHe: "עסקים ועבודה",
    icon: "💼",
    color: "#2d5fa1",
    words: [
      {
        hebrew: "פגישה",
        transliteration: "pgisha",
        english: "meeting",
        level: "intermediate",
        example_he: "יש לנו פגישה עם הלקוח בשעה עשר",
        example_en: "We have a meeting with the client at ten",
        similar: [
          { word: "ישיבה", note: "ישיבה = formal/official meeting (board meeting). פגישה = general meeting or appointment" },
          { word: "אסיפה", note: "אסיפה = assembly/gathering of many people" }
        ],
        usage_note: "פגישה is the everyday word. Use ישיבה for formal corporate/board meetings. אסיפה is for large gatherings like town halls."
      },
      {
        hebrew: "משא ומתן",
        transliteration: "masa u'matan",
        english: "negotiation",
        level: "advanced",
        example_he: "המשא ומתן על החוזה נמשך שלושה חודשים",
        example_en: "The negotiation over the contract lasted three months",
        similar: [
          { word: "דיון", note: "דיון = discussion/debate, not necessarily about a deal" },
          { word: "הסכם", note: "הסכם = the agreement/deal itself, not the process" }
        ],
        usage_note: "Literally 'give and take'. Used for any negotiation — business, political, even personal bargaining."
      },
      {
        hebrew: "להציג",
        transliteration: "lehatsig",
        english: "to present / to introduce",
        level: "intermediate",
        example_he: "אני אציג את התוכנית בפני ההנהלה",
        example_en: "I'll present the plan to management",
        similar: [
          { word: "להראות", note: "להראות = to show (casual). להציג = to present (formal)" },
          { word: "להכיר", note: "להכיר = to introduce people to each other. להציג = to present content or introduce formally" }
        ],
        usage_note: "להציג works for presentations and formal introductions. For casual 'let me show you' use להראות. For 'meet my friend' use להכיר."
      },
      {
        hebrew: "יעד",
        transliteration: "ya'ad",
        english: "target / goal",
        level: "intermediate",
        example_he: "הצלחנו לעמוד ביעדים של הרבעון",
        example_en: "We managed to meet the quarterly targets",
        similar: [
          { word: "מטרה", note: "מטרה = goal/purpose (broader). יעד = specific target/objective" },
          { word: "תכלית", note: "תכלית = ultimate purpose (literary/formal)" }
        ],
        usage_note: "יעד is the business word for KPIs and targets. מטרה is more general — life goals, aims. תכלית is literary."
      },
      {
        hebrew: "לנהל",
        transliteration: "lenahel",
        english: "to manage / to run",
        level: "intermediate",
        example_he: "היא מנהלת צוות של עשרים איש",
        example_en: "She manages a team of twenty people",
        similar: [
          { word: "להוביל", note: "להוביל = to lead (more inspirational). לנהל = to manage (operational)" },
          { word: "להפעיל", note: "להפעיל = to operate/run (a machine, system)" }
        ],
        usage_note: "לנהל is the standard word for managing people, projects, or businesses. להוביל implies leadership and vision."
      },
      {
        hebrew: "תקציב",
        transliteration: "taktsiv",
        english: "budget",
        level: "intermediate",
        example_he: "חרגנו מהתקציב ברבעון האחרון",
        example_en: "We exceeded the budget last quarter",
        similar: [
          { word: "הוצאות", note: "הוצאות = expenses (the actual spending)" },
          { word: "הקצאה", note: "הקצאה = allocation (distributing resources)" }
        ],
        usage_note: "תקציב is the planned budget. הוצאות are actual expenses. לחרוג מהתקציב = to exceed the budget."
      },
      {
        hebrew: "לגייס",
        transliteration: "legayes",
        english: "to recruit / to raise (funds)",
        level: "advanced",
        example_he: "החברה מגייסת עובדים חדשים לצוות הפיתוח",
        example_en: "The company is recruiting new employees for the dev team",
        similar: [
          { word: "להעסיק", note: "להעסיק = to employ (ongoing). לגייס = to recruit (the hiring process)" },
          { word: "לשכור", note: "לשכור = to hire/rent. Less formal than לגייס for people" }
        ],
        usage_note: "לגייס works for recruiting people AND raising capital. Context makes it clear. להעסיק = to employ someone who already works for you."
      },
      {
        hebrew: "סטארטאפ",
        transliteration: "startup",
        english: "startup",
        level: "intermediate",
        example_he: "הוא עזב את העבודה והקים סטארטאפ בתחום הפינטק",
        example_en: "He left his job and founded a startup in fintech",
        similar: [
          { word: "חברת הזנק", note: "חברת הזנק = the formal Hebrew term for startup (rarely used in speech)" },
          { word: "עסק", note: "עסק = business (general, any size)" }
        ],
        usage_note: "Everyone says סטארטאפ in Israel. חברת הזנק is the Academy of Hebrew Language term but sounds stiff in conversation."
      },
      {
        hebrew: "להשקיע",
        transliteration: "lehashki'a",
        english: "to invest",
        level: "intermediate",
        example_he: "כדאי להשקיע זמן בלימוד השפה",
        example_en: "It's worth investing time in learning the language",
        similar: [
          { word: "לממן", note: "לממן = to fund/finance (provide money for something specific)" },
          { word: "להוציא כסף", note: "להוציא כסף = to spend money (no expectation of return)" }
        ],
        usage_note: "להשקיע works for money, time, and effort. לממן is specifically about funding a project or venture."
      },
      {
        hebrew: "פרויקט",
        transliteration: "proyekt",
        english: "project",
        level: "intermediate",
        example_he: "הפרויקט אמור להסתיים עד סוף השנה",
        example_en: "The project is supposed to be finished by year end",
        similar: [
          { word: "מיזם", note: "מיזם = venture/initiative (bigger scope, more entrepreneurial)" },
          { word: "משימה", note: "משימה = task/mission (smaller, more specific)" }
        ],
        usage_note: "פרויקט is used exactly like English 'project'. מיזם implies a bigger entrepreneurial venture."
      },
      {
        hebrew: "לעמוד בלוח זמנים",
        transliteration: "la'amod belú'akh zmanim",
        english: "to meet a deadline",
        level: "advanced",
        example_he: "אנחנו חייבים לעמוד בלוח הזמנים הזה",
        example_en: "We must meet this deadline",
        similar: [
          { word: "דדליין", note: "דדליין = deadline (English loanword, very common in speech)" },
          { word: "מועד אחרון", note: "מועד אחרון = last date/deadline (more formal)" }
        ],
        usage_note: "In casual work talk, people say דדליין. In formal writing, use מועד אחרון or לוח זמנים."
      },
      {
        hebrew: "לפטר",
        transliteration: "lefater",
        english: "to fire / to lay off",
        level: "advanced",
        example_he: "החברה פיטרה עשרים אחוז מהעובדים",
        example_en: "The company laid off twenty percent of employees",
        similar: [
          { word: "להתפטר", note: "להתפטר = to resign (the employee quits)" },
          { word: "לפרוש", note: "לפרוש = to retire" }
        ],
        usage_note: "לפטר = employer fires. להתפטר = employee quits. The hitpa'el form flips the direction."
      },
      {
        hebrew: "שכר",
        transliteration: "sakhar",
        english: "salary / wage",
        level: "intermediate",
        example_he: "השכר הממוצע בהייטק גבוה מאוד",
        example_en: "The average salary in high-tech is very high",
        similar: [
          { word: "משכורת", note: "משכורת = monthly salary (the paycheck)" },
          { word: "הכנסה", note: "הכנסה = income (total, from all sources)" }
        ],
        usage_note: "שכר is the general concept of pay. משכורת is specifically the monthly paycheck. הכנסה is total income."
      },
      {
        hebrew: "קידום",
        transliteration: "kidum",
        english: "promotion / advancement",
        level: "intermediate",
        example_he: "היא קיבלה קידום לתפקיד סמנכ״לית",
        example_en: "She got promoted to VP",
        similar: [
          { word: "העלאה", note: "העלאה = raise (in salary). קידום = promotion (in position)" },
          { word: "התקדמות", note: "התקדמות = progress (general, not job-specific)" }
        ],
        usage_note: "קידום is career promotion. העלאה (בשכר) is a pay raise. You can get one without the other."
      },
      {
        hebrew: "יזם",
        transliteration: "yazam",
        english: "entrepreneur",
        level: "advanced",
        example_he: "היזם הצעיר גייס עשרה מיליון דולר",
        example_en: "The young entrepreneur raised ten million dollars",
        similar: [
          { word: "בעל עסק", note: "בעל עסק = business owner (not necessarily innovative)" },
          { word: "מייסד", note: "מייסד = founder (of a specific company)" }
        ],
        usage_note: "יזם implies innovation and risk-taking. בעל עסק is any business owner, including a shop owner."
      },
      {
        hebrew: "לסכם",
        transliteration: "lesakhém",
        english: "to summarize / to conclude",
        level: "intermediate",
        example_he: "בואו נסכם את הנקודות העיקריות מהפגישה",
        example_en: "Let's summarize the main points from the meeting",
        similar: [
          { word: "לסיים", note: "לסיים = to finish/end. לסכם = to wrap up with a summary" },
          { word: "לחתום", note: "לחתום = to sign (a deal). Sometimes confused with concluding" }
        ],
        usage_note: "לסכם means to summarize or reach a conclusion/agreement. לסיים just means to finish."
      }
    ]
  },
  daily: {
    name: "Daily Conversations",
    nameHe: "שיחות יומיומיות",
    icon: "💬",
    color: "#6b46c1",
    words: [
      {
        hebrew: "מה נשמע?",
        transliteration: "ma nishma?",
        english: "What's up? / How are you?",
        level: "intermediate",
        example_he: "היי, מה נשמע? לא דיברנו המון זמן",
        example_en: "Hey, what's up? We haven't talked in ages",
        similar: [
          { word: "מה שלומך?", note: "מה שלומך = How are you? (slightly more formal)" },
          { word: "מה קורה?", note: "מה קורה = What's happening? (very casual, like 'what's going on')" },
          { word: "מה העניינים?", note: "מה העניינים = How are things? (casual)" }
        ],
        usage_note: "מה נשמע is the most common Israeli greeting. מה קורה is more casual/young. מה שלומך is polite but slightly formal."
      },
      {
        hebrew: "בסדר גמור",
        transliteration: "beseder gamur",
        english: "absolutely fine / totally okay",
        level: "intermediate",
        example_he: "אל תדאג, הכל בסדר גמור",
        example_en: "Don't worry, everything is absolutely fine",
        similar: [
          { word: "בסדר", note: "בסדר = okay (neutral)" },
          { word: "מצוין", note: "מצוין = excellent (more enthusiastic)" },
          { word: "סבבה", note: "סבבה = cool/alright (slang)" }
        ],
        usage_note: "בסדר גמור emphasizes that things are completely fine. סבבה is very casual slang. מצוין is genuinely positive."
      },
      {
        hebrew: "לדעתי",
        transliteration: "leda'ati",
        english: "in my opinion",
        level: "intermediate",
        example_he: "לדעתי, זה לא רעיון טוב",
        example_en: "In my opinion, that's not a good idea",
        similar: [
          { word: "נראה לי", note: "נראה לי = I think / it seems to me (very common, casual)" },
          { word: "לפי דעתי", note: "לפי דעתי = according to my opinion (slightly more formal variant)" },
          { word: "אני חושב ש", note: "אני חושב ש = I think that (direct, simple)" }
        ],
        usage_note: "נראה לי is the most natural way to say 'I think' in everyday Hebrew. לדעתי is slightly more formal/assertive."
      },
      {
        hebrew: "דווקא",
        transliteration: "davka",
        english: "actually / specifically / on the contrary",
        level: "advanced",
        example_he: "דווקא אהבתי את הסרט, למרות הביקורות",
        example_en: "I actually liked the movie, despite the reviews",
        similar: [
          { word: "בעצם", note: "בעצם = actually/in fact (correcting or clarifying)" },
          { word: "למעשה", note: "למעשה = in practice/actually (more formal)" }
        ],
        usage_note: "דווקא is uniquely Israeli — it means 'contrary to what you'd expect' or 'specifically/deliberately'. Very hard to translate. Essential word."
      },
      {
        hebrew: "כאילו",
        transliteration: "ke'ilu",
        english: "like / as if / sort of",
        level: "intermediate",
        example_he: "זה היה כאילו חלום, לא יכולתי להאמין",
        example_en: "It was like a dream, I couldn't believe it",
        similar: [
          { word: "כמו", note: "כמו = like/as (straightforward comparison)" },
          { word: "סוג של", note: "סוג של = sort of / kind of" }
        ],
        usage_note: "כאילו is massively overused in casual Israeli speech (like 'like' in English). Formal: כמו. Casual filler: כאילו."
      },
      {
        hebrew: "להתלונן",
        transliteration: "lehitlonen",
        english: "to complain",
        level: "intermediate",
        example_he: "הוא תמיד מתלונן על מזג האוויר",
        example_en: "He always complains about the weather",
        similar: [
          { word: "לקטר", note: "לקטר = to grumble/nag (colloquial, slightly negative)" },
          { word: "להגיש תלונה", note: "להגיש תלונה = to file a complaint (formal/official)" }
        ],
        usage_note: "להתלונן is standard. לקטר is more colloquial and implies annoying, repetitive complaining."
      },
      {
        hebrew: "לוותר",
        transliteration: "levater",
        english: "to give up / to let go",
        level: "intermediate",
        example_he: "אני לא מוותר על החלום שלי",
        example_en: "I'm not giving up on my dream",
        similar: [
          { word: "להפסיק", note: "להפסיק = to stop (an action). לוותר = to give up (a goal/desire)" },
          { word: "לוותר על", note: "לוותר על = to forgo/waive something specific" }
        ],
        usage_note: "לוותר means to relinquish or give up on something. It's not the same as stopping an activity (להפסיק)."
      },
      {
        hebrew: "להתרגש",
        transliteration: "lehitragesh",
        english: "to be excited / to be moved",
        level: "intermediate",
        example_he: "התרגשתי מאוד מהנאום שלו",
        example_en: "I was very moved by his speech",
        similar: [
          { word: "לשמוח", note: "לשמוח = to be happy (pure joy). להתרגש = to be emotionally stirred" },
          { word: "להיות נרגש", note: "נרגש = excited/moved (adjective form)" }
        ],
        usage_note: "להתרגש covers both excitement and being emotionally moved. Context determines which. It's NOT the same as English 'excited' for anticipation — for that use מתרגש or נרגש."
      },
      {
        hebrew: "בכלל",
        transliteration: "bikhlal",
        english: "at all / in general / actually",
        level: "advanced",
        example_he: "אני בכלל לא מבין מה הבעיה",
        example_en: "I don't understand the problem at all",
        similar: [
          { word: "בדרך כלל", note: "בדרך כלל = usually/generally" },
          { word: "בסך הכל", note: "בסך הכל = all in all / overall" }
        ],
        usage_note: "בכלל has multiple uses: 'at all' (negation), 'in general', or 'actually' (changing topic). Very versatile Israeli word."
      },
      {
        hebrew: "לשוחח",
        transliteration: "lesokhe'akh",
        english: "to converse / to chat",
        level: "intermediate",
        example_he: "בואו נשב ונשוחח על זה בשקט",
        example_en: "Let's sit down and talk about it calmly",
        similar: [
          { word: "לדבר", note: "לדבר = to talk/speak (most common, general)" },
          { word: "לפטפט", note: "לפטפט = to chat/gossip (casual, sometimes negative)" },
          { word: "להתכתב", note: "להתכתב = to correspond (in writing)" }
        ],
        usage_note: "לדבר is everyday 'to talk'. לשוחח is slightly more refined — a real conversation. לפטפט is idle chatter."
      },
      {
        hebrew: "סתם",
        transliteration: "stam",
        english: "just / for no reason / kidding",
        level: "intermediate",
        example_he: "סתם, רציתי לשאול משהו",
        example_en: "Just, I wanted to ask something",
        similar: [
          { word: "רק", note: "רק = just/only (quantity/limitation)" },
          { word: "פשוט", note: "פשוט = simply" }
        ],
        usage_note: "סתם is very Israeli. It means 'just because', 'for no reason', or 'I'm kidding'. רק means 'only/just' in terms of quantity."
      },
      {
        hebrew: "להגזים",
        transliteration: "lehagzim",
        english: "to exaggerate",
        level: "intermediate",
        example_he: "אל תגזים, זה לא כזה נורא",
        example_en: "Don't exaggerate, it's not that terrible",
        similar: [
          { word: "לגזום", note: "לגזום = to prune (plants)! Don't confuse with להגזים" },
          { word: "להפריז", note: "להפריז = to exaggerate (more formal/literary)" }
        ],
        usage_note: "להגזים is the common word. אל תגזים! (don't exaggerate!) is a very common phrase. להפריז is more literary."
      },
      {
        hebrew: "תכלס",
        transliteration: "takhles",
        english: "bottom line / practically speaking",
        level: "advanced",
        example_he: "תכלס, מה אתה מציע שנעשה?",
        example_en: "Bottom line, what do you suggest we do?",
        similar: [
          { word: "בפועל", note: "בפועל = in practice (formal)" },
          { word: "בשורה התחתונה", note: "בשורה התחתונה = bottom line (literal translation, less common)" }
        ],
        usage_note: "תכלס (from Yiddish tachlis) is quintessentially Israeli. Means 'let's get to the point' or 'practically speaking'. Very common in speech."
      },
      {
        hebrew: "לא יודע מה",
        transliteration: "lo yode'a ma",
        english: "I don't know what / whatever",
        level: "intermediate",
        example_he: "הוא אמר לא יודע מה על הפרויקט",
        example_en: "He said something or other about the project",
        similar: [
          { word: "משהו", note: "משהו = something (specific)" },
          { word: "מה שהוא", note: "מה שהוא = whatever/something (indefinite)" }
        ],
        usage_note: "לא יודע מה is a casual filler meaning 'something or other' or 'whatever'. Very colloquial."
      },
      {
        hebrew: "חבל",
        transliteration: "khaval",
        english: "it's a shame / too bad",
        level: "intermediate",
        example_he: "חבל שלא באת למסיבה, היה כיף",
        example_en: "Too bad you didn't come to the party, it was fun",
        similar: [
          { word: "חבל על הזמן", note: "חבל על הזמן = amazing/incredible (slang! opposite meaning)" },
          { word: "מזל", note: "מזל = luck. אין מזל = bad luck" }
        ],
        usage_note: "חבל = it's a shame. But חבל על הזמן literally means 'a waste of time' yet is used as slang for 'amazing'. Context is everything."
      },
      {
        hebrew: "להסתדר",
        transliteration: "lehistader",
        english: "to manage / to get by / to get along",
        level: "advanced",
        example_he: "אל תדאג, אני אסתדר",
        example_en: "Don't worry, I'll manage",
        similar: [
          { word: "להצליח", note: "להצליח = to succeed (achieving a goal)" },
          { word: "להתמודד", note: "להתמודד = to cope/deal with (a challenge)" }
        ],
        usage_note: "להסתדר is very Israeli — it means to figure things out, get by, manage. Also means to get along with someone."
      }
    ]
  },

  food: {
    name: "Food & Dining",
    nameHe: "אוכל ומסעדות",
    icon: "🍽️",
    color: "#c05621",
    words: [
      {
        hebrew: "להזמין",
        transliteration: "lehazmin",
        english: "to order / to invite",
        level: "intermediate",
        example_he: "אני רוצה להזמין את המנה העיקרית",
        example_en: "I want to order the main course",
        similar: [
          { word: "לבקש", note: "לבקש = to ask for/request (more casual)" },
          { word: "להזמין (אנשים)", note: "להזמין also means to invite people — same word!" }
        ],
        usage_note: "להזמין means both 'to order' (food, products) and 'to invite' (people). Context makes it clear."
      },
      {
        hebrew: "מנה",
        transliteration: "mana",
        english: "dish / portion",
        level: "intermediate",
        example_he: "המנה הזאת מספיקה לשני אנשים",
        example_en: "This dish is enough for two people",
        similar: [
          { word: "תבשיל", note: "תבשיל = a cooked dish/stew (specific to cooked food)" },
          { word: "מרכיב", note: "מרכיב = ingredient (component of a dish)" }
        ],
        usage_note: "מנה is the general word for a dish/course at a restaurant. מנה ראשונה = starter, מנה עיקרית = main course."
      },
      {
        hebrew: "טעים",
        transliteration: "ta'im",
        english: "delicious / tasty",
        level: "intermediate",
        example_he: "האוכל פה ממש טעים",
        example_en: "The food here is really delicious",
        similar: [
          { word: "משובח", note: "משובח = excellent/fine (more refined, for quality)" },
          { word: "מעולה", note: "מעולה = superb/excellent (general, not food-specific)" },
          { word: "אלוהי", note: "אלוהי = divine/heavenly (slang for amazing food)" }
        ],
        usage_note: "טעים is the standard word. For emphasis: טעים ברצינות (seriously tasty). Slang: אלוהי (divine)."
      },
      {
        hebrew: "חשבון",
        transliteration: "kheshbon",
        english: "bill / check",
        level: "intermediate",
        example_he: "אפשר לקבל את החשבון, בבקשה?",
        example_en: "Can I get the bill, please?",
        similar: [
          { word: "קבלה", note: "קבלה = receipt (proof of payment)" },
          { word: "תשלום", note: "תשלום = payment (the act of paying)" }
        ],
        usage_note: "חשבון is the bill at a restaurant. Also means 'account' (bank account = חשבון בנק). קבלה is the receipt you get after paying."
      },
      {
        hebrew: "לבשל",
        transliteration: "levashel",
        english: "to cook",
        level: "intermediate",
        example_he: "אני אוהב לבשל אוכל ביתי בסופי שבוע",
        example_en: "I like to cook home food on weekends",
        similar: [
          { word: "לאפות", note: "לאפות = to bake (oven-based)" },
          { word: "לטגן", note: "לטגן = to fry" },
          { word: "להכין", note: "להכין = to prepare (general, includes no-cook dishes)" }
        ],
        usage_note: "לבשל is specifically cooking with heat. להכין אוכל is more general — preparing food, including salads etc."
      },
      {
        hebrew: "תפריט",
        transliteration: "tafrit",
        english: "menu",
        level: "intermediate",
        example_he: "אפשר לראות את התפריט?",
        example_en: "Can I see the menu?",
        similar: [
          { word: "מנות", note: "מנות = dishes (the items on the menu)" },
          { word: "תפריט טעימות", note: "תפריט טעימות = tasting menu" }
        ],
        usage_note: "תפריט is menu in a restaurant. Also used for digital menus (תפריט ראשי = main menu in software)."
      },
      {
        hebrew: "כשר",
        transliteration: "kasher",
        english: "kosher",
        level: "intermediate",
        example_he: "המסעדה הזאת כשרה?",
        example_en: "Is this restaurant kosher?",
        similar: [
          { word: "חלבי", note: "חלבי = dairy (kosher category)" },
          { word: "בשרי", note: "בשרי = meat (kosher category)" },
          { word: "פרווה", note: "פרווה = pareve/neutral (neither meat nor dairy)" }
        ],
        usage_note: "In slang, כשר also means 'legit' or 'okay'. זה כשר = that's legit/fine."
      },
      {
        hebrew: "לטעום",
        transliteration: "lit'om",
        english: "to taste / to try (food)",
        level: "intermediate",
        example_he: "אתה רוצה לטעום מהמנה שלי?",
        example_en: "Do you want to taste my dish?",
        similar: [
          { word: "לנסות", note: "לנסות = to try (general, not food-specific)" },
          { word: "להתנסות", note: "להתנסות = to experience/try out (more formal)" }
        ],
        usage_note: "לטעום is specifically for tasting food/drink. לנסות is general 'to try'. תטעם את זה! = Try this (food)!"
      },
      {
        hebrew: "ארוחה",
        transliteration: "arukha",
        english: "meal",
        level: "intermediate",
        example_he: "ארוחת הבוקר הישראלית מפורסמת בעולם",
        example_en: "The Israeli breakfast is famous worldwide",
        similar: [
          { word: "סעודה", note: "סעודה = feast/formal meal (Shabbat dinner, holiday meal)" },
          { word: "נשנוש", note: "נשנוש = snack" }
        ],
        usage_note: "ארוחת בוקר = breakfast, ארוחת צהריים = lunch, ארוחת ערב = dinner. סעודה is for special/festive meals."
      },
      {
        hebrew: "מתכון",
        transliteration: "matkon",
        english: "recipe",
        level: "intermediate",
        example_he: "יש לך את המתכון לעוגת השוקולד?",
        example_en: "Do you have the recipe for the chocolate cake?",
        similar: [
          { word: "הוראות הכנה", note: "הוראות הכנה = preparation instructions (more formal)" },
          { word: "מרכיבים", note: "מרכיבים = ingredients (part of a recipe)" }
        ],
        usage_note: "מתכון is recipe. The root is the same as תכונה (quality/property). מרכיבים are the ingredients list."
      },
      {
        hebrew: "לשריין שולחן",
        transliteration: "lesharyen shulkhan",
        english: "to reserve a table",
        level: "advanced",
        example_he: "שריינתי שולחן לארבעה בשמונה בערב",
        example_en: "I reserved a table for four at eight PM",
        similar: [
          { word: "להזמין מקום", note: "להזמין מקום = to book a place (also common)" },
          { word: "לשמור מקום", note: "לשמור מקום = to save a spot (informal)" }
        ],
        usage_note: "לשריין is colloquial for reserving/booking. להזמין מקום is also fine. לשריין comes from military slang (to armor/secure)."
      },
      {
        hebrew: "חריף",
        transliteration: "kharif",
        english: "spicy / sharp",
        level: "intermediate",
        example_he: "אני לא אוהב אוכל חריף מדי",
        example_en: "I don't like food that's too spicy",
        similar: [
          { word: "מתובל", note: "מתובל = seasoned/spiced (not necessarily hot)" },
          { word: "עז", note: "עז = strong/intense (for flavors, cheese)" }
        ],
        usage_note: "חריף = hot/spicy. מתובל = well-seasoned (could be mild). Also: חריף can mean 'sharp' for a person (clever)."
      },
      {
        hebrew: "תיאבון",
        transliteration: "te'avon",
        english: "appetite",
        level: "intermediate",
        example_he: "בתיאבון! תהנו מהארוחה",
        example_en: "Bon appétit! Enjoy the meal",
        similar: [
          { word: "רעב", note: "רעב = hungry (the feeling)" },
          { word: "בתיאבון", note: "בתיאבון = bon appétit (the standard phrase before eating)" }
        ],
        usage_note: "בתיאבון is what you say before someone eats — like bon appétit. אין לי תיאבון = I have no appetite."
      },
      {
        hebrew: "טבעוני",
        transliteration: "tiv'oni",
        english: "vegan",
        level: "intermediate",
        example_he: "יש לכם אפשרויות טבעוניות בתפריט?",
        example_en: "Do you have vegan options on the menu?",
        similar: [
          { word: "צמחוני", note: "צמחוני = vegetarian (no meat, but dairy/eggs okay)" },
          { word: "טבעוני", note: "טבעוני = vegan (no animal products at all)" }
        ],
        usage_note: "Israel has a huge vegan scene. טבעוני = vegan, צמחוני = vegetarian. Tel Aviv is known as a vegan capital."
      },
      {
        hebrew: "לפנק את עצמי",
        transliteration: "lefanek et atsmi",
        english: "to treat myself",
        level: "advanced",
        example_he: "היום אני מפנק את עצמי עם ארוחה במסעדה",
        example_en: "Today I'm treating myself to a restaurant meal",
        similar: [
          { word: "להתפנק", note: "להתפנק = to pamper oneself / be pampered" },
          { word: "לכבד", note: "לכבד = to treat/honor someone (with food/drink)" }
        ],
        usage_note: "לפנק = to pamper/spoil. להתפנק = to indulge/be pampered. Very common in food and lifestyle contexts."
      }
    ]
  },
  travel: {
    name: "Travel & Directions",
    nameHe: "טיולים וכיוונים",
    icon: "✈️",
    color: "#2b6cb0",
    words: [
      {
        hebrew: "להגיע",
        transliteration: "lehagi'a",
        english: "to arrive / to reach",
        level: "intermediate",
        example_he: "איך מגיעים לתחנה המרכזית?",
        example_en: "How do you get to the central station?",
        similar: [
          { word: "לבוא", note: "לבוא = to come (movement toward speaker). להגיע = to arrive/reach (destination)" },
          { word: "להגיע ל", note: "להגיע ל = to reach/arrive at. להגיע אל = more formal" }
        ],
        usage_note: "להגיע is 'to arrive/get to a place'. לבוא is 'to come'. איך מגיעים ל...? is the standard way to ask for directions."
      },
      {
        hebrew: "לפנות",
        transliteration: "lifnot",
        english: "to turn",
        level: "intermediate",
        example_he: "פנה ימינה ברמזור הבא",
        example_en: "Turn right at the next traffic light",
        similar: [
          { word: "לסובב", note: "לסובב = to rotate/spin (an object)" },
          { word: "להסתובב", note: "להסתובב = to turn around / to wander" }
        ],
        usage_note: "לפנות ימינה/שמאלה = turn right/left. להסתובב = to turn around or to walk around/explore."
      },
      {
        hebrew: "רמזור",
        transliteration: "ramzor",
        english: "traffic light",
        level: "intermediate",
        example_he: "עצור ברמזור ופנה שמאלה",
        example_en: "Stop at the traffic light and turn left",
        similar: [
          { word: "צומת", note: "צומת = intersection/junction" },
          { word: "כיכר", note: "כיכר = roundabout / square" }
        ],
        usage_note: "רמזור = traffic light. צומת = intersection. כיכר = roundabout (also: town square)."
      },
      {
        hebrew: "טיסה",
        transliteration: "tisa",
        english: "flight",
        level: "intermediate",
        example_he: "הטיסה שלי מתעכבת בשעתיים",
        example_en: "My flight is delayed by two hours",
        similar: [
          { word: "נסיעה", note: "נסיעה = trip/ride (by land)" },
          { word: "מסע", note: "מסע = journey (longer, more significant)" },
          { word: "טיול", note: "טיול = trip/hike (leisure)" }
        ],
        usage_note: "טיסה = flight. נסיעה = a ride/drive. טיול = a trip for fun. מסע = a significant journey."
      },
      {
        hebrew: "לנווט",
        transliteration: "lenavét",
        english: "to navigate",
        level: "intermediate",
        example_he: "אני משתמש בוויז כדי לנווט",
        example_en: "I use Waze to navigate",
        similar: [
          { word: "להתמצא", note: "להתמצא = to orient oneself / find your way" },
          { word: "למצוא את הדרך", note: "למצוא את הדרך = to find the way" }
        ],
        usage_note: "לנווט is modern Hebrew for navigate (GPS etc). להתמצא means to orient yourself, find your bearings."
      },
      {
        hebrew: "מלון",
        transliteration: "malon",
        english: "hotel",
        level: "intermediate",
        example_he: "הזמנתי חדר במלון ליד הים",
        example_en: "I booked a room at a hotel near the sea",
        similar: [
          { word: "אכסניה", note: "אכסניה = hostel" },
          { word: "צימר", note: "צימר = B&B / cabin (very popular in Israel)" },
          { word: "דירת נופש", note: "דירת נופש = vacation apartment" }
        ],
        usage_note: "צימר (from German Zimmer = room) is hugely popular in Israel — small cabins/B&Bs in the north. Not the same as a hotel."
      },
      {
        hebrew: "תחבורה ציבורית",
        transliteration: "takhbura tsiburit",
        english: "public transportation",
        level: "intermediate",
        example_he: "התחבורה הציבורית בתל אביב השתפרה מאוד",
        example_en: "Public transportation in Tel Aviv has improved a lot",
        similar: [
          { word: "אוטובוס", note: "אוטובוס = bus" },
          { word: "רכבת", note: "רכבת = train" },
          { word: "רכבת קלה", note: "רכבת קלה = light rail" }
        ],
        usage_note: "תחבורה ציבורית is the formal term. In casual speech: אני נוסע באוטובוס/ברכבת."
      },
      {
        hebrew: "לעבור",
        transliteration: "la'avor",
        english: "to pass / to cross / to go through",
        level: "intermediate",
        example_he: "תעבור את הכביש בזהירות",
        example_en: "Cross the road carefully",
        similar: [
          { word: "לחצות", note: "לחצות = to cross (more formal, specifically crossing)" },
          { word: "לעבור דרך", note: "לעבור דרך = to pass through" }
        ],
        usage_note: "לעבור is very versatile: to pass, cross, go through, move (apartments). לחצות is specifically to cross (a road, border)."
      },
      {
        hebrew: "מפה",
        transliteration: "mapa",
        english: "map",
        level: "intermediate",
        example_he: "יש לך מפה של האזור?",
        example_en: "Do you have a map of the area?",
        similar: [
          { word: "ניווט", note: "ניווט = navigation (GPS-based)" },
          { word: "אפליקציית מפות", note: "אפליקציית מפות = maps app" }
        ],
        usage_note: "מפה is a physical or digital map. Most Israelis just say וויז or גוגל מפות for navigation."
      },
      {
        hebrew: "לטייל",
        transliteration: "letayel",
        english: "to travel / to hike / to tour",
        level: "intermediate",
        example_he: "טיילנו בצפון במשך שבוע",
        example_en: "We traveled in the north for a week",
        similar: [
          { word: "לנסוע", note: "לנסוע = to travel/drive (getting from A to B)" },
          { word: "לטפס", note: "לטפס = to climb/hike (uphill)" },
          { word: "לצאת לטיול", note: "לצאת לטיול = to go on a trip" }
        ],
        usage_note: "לטייל = to tour/travel for pleasure. לנסוע = to travel/drive (transportation). לטייל ברגל = to walk/hike."
      },
      {
        hebrew: "גבול",
        transliteration: "gvul",
        english: "border / boundary / limit",
        level: "advanced",
        example_he: "עברנו את הגבול בלי בעיות",
        example_en: "We crossed the border without problems",
        similar: [
          { word: "מעבר גבול", note: "מעבר גבול = border crossing (the checkpoint)" },
          { word: "תחום", note: "תחום = domain/field/area (abstract boundary)" }
        ],
        usage_note: "גבול = physical border or limit. Also used figuratively: לשים גבולות = to set boundaries."
      },
      {
        hebrew: "להתארח",
        transliteration: "lehit'are'akh",
        english: "to stay as a guest",
        level: "advanced",
        example_he: "התארחנו אצל חברים בחיפה",
        example_en: "We stayed with friends in Haifa",
        similar: [
          { word: "לארח", note: "לארח = to host (the opposite — you're the host)" },
          { word: "ללון", note: "ללון = to stay overnight / to sleep over" }
        ],
        usage_note: "להתארח = to be a guest. לארח = to host. ללון = to sleep over/stay the night."
      },
      {
        hebrew: "פקק",
        transliteration: "pkak",
        english: "traffic jam",
        level: "intermediate",
        example_he: "יש פקק ענק בכביש החוף",
        example_en: "There's a huge traffic jam on the coastal road",
        similar: [
          { word: "עומס", note: "עומס = congestion/load (also for traffic)" },
          { word: "תנועה", note: "תנועה = traffic (general)" }
        ],
        usage_note: "פקק is the everyday word for traffic jam. Also means 'cork' or 'plug'. תקוע בפקק = stuck in traffic."
      },
      {
        hebrew: "כיוון",
        transliteration: "kivun",
        english: "direction",
        level: "intermediate",
        example_he: "באיזה כיוון התחנה?",
        example_en: "In which direction is the station?",
        similar: [
          { word: "צד", note: "צד = side (left side, right side)" },
          { word: "מסלול", note: "מסלול = route/path/track" }
        ],
        usage_note: "כיוון = direction. בכיוון של = in the direction of. Also figurative: כיוון חשיבה = way of thinking."
      },
      {
        hebrew: "לעצור",
        transliteration: "la'atsor",
        english: "to stop",
        level: "intermediate",
        example_he: "תעצור כאן, אני יורד",
        example_en: "Stop here, I'm getting off",
        similar: [
          { word: "להפסיק", note: "להפסיק = to stop (an activity/action)" },
          { word: "לעצור", note: "לעצור = to stop (movement/vehicle)" },
          { word: "לעכב", note: "לעכב = to delay/hold up" }
        ],
        usage_note: "לעצור = to stop moving. להפסיק = to stop doing something. תעצור! = Stop! (to a driver). תפסיק! = Stop it! (behavior)."
      }
    ]
  },

  news: {
    name: "News & Current Events",
    nameHe: "חדשות ואקטואליה",
    icon: "📰",
    color: "#9b2c2c",
    words: [
      {
        hebrew: "ממשלה",
        transliteration: "memshala",
        english: "government",
        level: "intermediate",
        example_he: "הממשלה אישרה את התקציב החדש",
        example_en: "The government approved the new budget",
        similar: [
          { word: "כנסת", note: "כנסת = parliament (the Israeli legislature)" },
          { word: "שלטון", note: "שלטון = rule/regime/authority" }
        ],
        usage_note: "ממשלה = the government (executive branch). כנסת = parliament (legislative). שלטון = governance/rule in general."
      },
      {
        hebrew: "בחירות",
        transliteration: "bkhirot",
        english: "elections",
        level: "intermediate",
        example_he: "הבחירות הבאות יתקיימו בנובמבר",
        example_en: "The next elections will take place in November",
        similar: [
          { word: "הצבעה", note: "הצבעה = vote/voting (the act)" },
          { word: "קלפי", note: "קלפי = ballot box / polling station" }
        ],
        usage_note: "בחירות = elections (the event). הצבעה = the act of voting. ללכת להצביע = to go vote."
      },
      {
        hebrew: "כלכלה",
        transliteration: "kalkala",
        english: "economy",
        level: "intermediate",
        example_he: "הכלכלה הישראלית צומחת בקצב מהיר",
        example_en: "The Israeli economy is growing at a fast pace",
        similar: [
          { word: "שוק", note: "שוק = market (financial or physical)" },
          { word: "תוצר", note: "תוצר = product/GDP (תוצר מקומי גולמי = GDP)" }
        ],
        usage_note: "כלכלה = economy. כלכלי = economic. מצב כלכלי = economic situation."
      },
      {
        hebrew: "הפגנה",
        transliteration: "hafgana",
        english: "demonstration / protest",
        level: "intermediate",
        example_he: "אלפי אנשים יצאו להפגנה בתל אביב",
        example_en: "Thousands of people went to a demonstration in Tel Aviv",
        similar: [
          { word: "מחאה", note: "מחאה = protest (broader concept, movement)" },
          { word: "שביתה", note: "שביתה = strike (work stoppage)" }
        ],
        usage_note: "הפגנה = a specific protest event. מחאה = the protest movement/concept. מחאה חברתית = social protest."
      },
      {
        hebrew: "לדווח",
        transliteration: "ledave'akh",
        english: "to report",
        level: "intermediate",
        example_he: "הכתב דיווח מהשטח על המצב",
        example_en: "The reporter reported from the field about the situation",
        similar: [
          { word: "לספר", note: "לספר = to tell (casual, personal)" },
          { word: "להודיע", note: "להודיע = to announce/notify (official)" }
        ],
        usage_note: "לדווח = to report (journalism, official). לספר = to tell (a story, personal). להודיע = to announce/inform."
      },
      {
        hebrew: "משבר",
        transliteration: "mashber",
        english: "crisis",
        level: "intermediate",
        example_he: "המדינה נמצאת במשבר פוליטי חמור",
        example_en: "The country is in a severe political crisis",
        similar: [
          { word: "בעיה", note: "בעיה = problem (less severe)" },
          { word: "אסון", note: "אסון = disaster/catastrophe (worse than crisis)" }
        ],
        usage_note: "משבר = crisis (serious but potentially solvable). אסון = disaster (catastrophic). בעיה = problem (manageable)."
      },
      {
        hebrew: "הסכם",
        transliteration: "heskem",
        english: "agreement / accord",
        level: "intermediate",
        example_he: "שתי המדינות חתמו על הסכם שלום",
        example_en: "The two countries signed a peace agreement",
        similar: [
          { word: "חוזה", note: "חוזה = contract (legally binding)" },
          { word: "עסקה", note: "עסקה = deal/transaction (business)" }
        ],
        usage_note: "הסכם = agreement (political, diplomatic). חוזה = contract (legal). עסקה = business deal."
      },
      {
        hebrew: "לתמוך",
        transliteration: "litmokh",
        english: "to support",
        level: "intermediate",
        example_he: "רוב הציבור תומך ברפורמה",
        example_en: "Most of the public supports the reform",
        similar: [
          { word: "לגבות", note: "לגבות = to back/support (more active, political)" },
          { word: "להזדהות עם", note: "להזדהות עם = to identify with / sympathize" }
        ],
        usage_note: "לתמוך = to support (a cause, person, policy). לגבות = to back someone up. תמיכה = support (noun)."
      },
      {
        hebrew: "להתנגד",
        transliteration: "lehitnaged",
        english: "to oppose",
        level: "intermediate",
        example_he: "האופוזיציה מתנגדת לחוק החדש",
        example_en: "The opposition opposes the new law",
        similar: [
          { word: "לסרב", note: "לסרב = to refuse (personal decision)" },
          { word: "להתנגד ל", note: "להתנגד ל = to oppose (a policy/idea)" }
        ],
        usage_note: "להתנגד = to oppose (ideological/political). לסרב = to refuse (personal). התנגדות = opposition/resistance."
      },
      {
        hebrew: "רפורמה",
        transliteration: "reforma",
        english: "reform",
        level: "advanced",
        example_he: "הרפורמה במערכת החינוך עוררה ויכוח",
        example_en: "The education reform sparked debate",
        similar: [
          { word: "שינוי", note: "שינוי = change (general)" },
          { word: "מהפכה", note: "מהפכה = revolution (dramatic change)" }
        ],
        usage_note: "רפורמה = structured reform (policy). שינוי = any change. מהפכה = revolution (political or figurative)."
      },
      {
        hebrew: "תקשורת",
        transliteration: "tikshoret",
        english: "media / communications",
        level: "intermediate",
        example_he: "התקשורת סיקרה את האירוע בהרחבה",
        example_en: "The media covered the event extensively",
        similar: [
          { word: "עיתונות", note: "עיתונות = press/journalism (print-focused)" },
          { word: "רשתות חברתיות", note: "רשתות חברתיות = social media/networks" }
        ],
        usage_note: "תקשורת = media (all types). עיתונות = press/journalism. כלי תקשורת = media outlets."
      },
      {
        hebrew: "פיגוע",
        transliteration: "pigu'a",
        english: "terror attack",
        level: "advanced",
        example_he: "הפיגוע אירע במרכז העיר",
        example_en: "The attack occurred in the city center",
        similar: [
          { word: "תקיפה", note: "תקיפה = attack/assault (general, military)" },
          { word: "פיצוץ", note: "פיצוץ = explosion" }
        ],
        usage_note: "פיגוע specifically means a terror attack. תקיפה is a general attack (military, physical). Very important distinction in Israeli news."
      },
      {
        hebrew: "לפתור",
        transliteration: "liftor",
        english: "to solve",
        level: "intermediate",
        example_he: "צריך לפתור את הבעיה הזאת בהקדם",
        example_en: "We need to solve this problem as soon as possible",
        similar: [
          { word: "להתמודד עם", note: "להתמודד עם = to deal with / cope with (ongoing)" },
          { word: "ליישב", note: "ליישב = to settle/resolve (a dispute)" }
        ],
        usage_note: "לפתור = to solve (find a solution). להתמודד עם = to deal with (manage, not necessarily solve). ליישב = to settle a conflict."
      },
      {
        hebrew: "חקיקה",
        transliteration: "khakika",
        english: "legislation",
        level: "advanced",
        example_he: "הכנסת העבירה חקיקה חדשה בנושא",
        example_en: "The Knesset passed new legislation on the matter",
        similar: [
          { word: "חוק", note: "חוק = law (a specific law)" },
          { word: "תקנה", note: "תקנה = regulation (secondary legislation)" }
        ],
        usage_note: "חקיקה = legislation (the process or body of laws). חוק = a specific law. הצעת חוק = bill (proposed law)."
      },
      {
        hebrew: "ביטחון",
        transliteration: "bitakhon",
        english: "security",
        level: "intermediate",
        example_he: "מצב הביטחון השתפר בחודשים האחרונים",
        example_en: "The security situation improved in recent months",
        similar: [
          { word: "בטיחות", note: "בטיחות = safety (personal, workplace)" },
          { word: "הגנה", note: "הגנה = defense/protection" }
        ],
        usage_note: "ביטחון = national security. בטיחות = personal safety. שירותי ביטחון = security services. בטיחות בדרכים = road safety."
      },
      {
        hebrew: "לחשוף",
        transliteration: "lakhsof",
        english: "to expose / to reveal",
        level: "advanced",
        example_he: "העיתונאי חשף שחיתות בממשלה",
        example_en: "The journalist exposed corruption in the government",
        similar: [
          { word: "לגלות", note: "לגלות = to discover/find out (less dramatic)" },
          { word: "להדליף", note: "להדליף = to leak (information)" }
        ],
        usage_note: "לחשוף = to expose/uncover (investigative). לגלות = to discover (could be accidental). להדליף = to leak (deliberately)."
      }
    ]
  },
  health: {
    name: "Health & Body",
    nameHe: "בריאות וגוף",
    icon: "🏥",
    color: "#276749",
    words: [
      {
        hebrew: "להרגיש",
        transliteration: "lehargish",
        english: "to feel",
        level: "intermediate",
        example_he: "אני לא מרגיש טוב היום",
        example_en: "I don't feel well today",
        similar: [
          { word: "לחוש", note: "לחוש = to feel/sense (more literary/formal)" },
          { word: "להרגיש ב", note: "להרגיש ב = to notice/sense something" }
        ],
        usage_note: "להרגיש is the everyday word for feeling. לחוש is more literary. להרגיש ב = to notice (I felt something was wrong)."
      },
      {
        hebrew: "כאב",
        transliteration: "ke'ev",
        english: "pain",
        level: "intermediate",
        example_he: "יש לי כאב ראש נורא",
        example_en: "I have a terrible headache",
        similar: [
          { word: "מכאוב", note: "מכאוב = ache/suffering (more literary)" },
          { word: "סבל", note: "סבל = suffering (broader, emotional too)" }
        ],
        usage_note: "כאב ראש = headache, כאב בטן = stomachache, כאב גרון = sore throat. Very practical word."
      },
      {
        hebrew: "תרופה",
        transliteration: "trufa",
        english: "medicine / medication",
        level: "intermediate",
        example_he: "הרופא רשם לי תרופה חדשה",
        example_en: "The doctor prescribed me a new medication",
        similar: [
          { word: "כדור", note: "כדור = pill (also means ball)" },
          { word: "טיפול", note: "טיפול = treatment (broader than medication)" }
        ],
        usage_note: "תרופה = medicine/drug. כדור = pill. לקחת כדור = to take a pill. מרשם = prescription."
      },
      {
        hebrew: "תור",
        transliteration: "tor",
        english: "appointment / turn in line",
        level: "intermediate",
        example_he: "קבעתי תור לרופא ליום שלישי",
        example_en: "I made a doctor's appointment for Tuesday",
        similar: [
          { word: "פגישה", note: "פגישה = meeting/appointment (general)" },
          { word: "תור (בתור)", note: "תור also means your turn in a queue" }
        ],
        usage_note: "תור = doctor's appointment AND your turn in line. לקבוע תור = to make an appointment. לעמוד בתור = to stand in line."
      },
      {
        hebrew: "בדיקה",
        transliteration: "bdika",
        english: "test / examination / check-up",
        level: "intermediate",
        example_he: "עשיתי בדיקת דם ותוצאות יגיעו מחר",
        example_en: "I did a blood test and results will come tomorrow",
        similar: [
          { word: "מבחן", note: "מבחן = test/exam (academic)" },
          { word: "בדיקה רפואית", note: "בדיקה רפואית = medical examination" }
        ],
        usage_note: "בדיקה = medical test/check. מבחן = academic exam. בדיקת דם = blood test. בדיקה שגרתית = routine check-up."
      },
      {
        hebrew: "להחלים",
        transliteration: "lehakhlim",
        english: "to recover / to get better",
        level: "intermediate",
        example_he: "לקח לי שבועיים להחלים מהשפעת",
        example_en: "It took me two weeks to recover from the flu",
        similar: [
          { word: "להבריא", note: "להבריא = to heal/get healthy (similar but slightly more formal)" },
          { word: "להשתפר", note: "להשתפר = to improve (general, not just health)" }
        ],
        usage_note: "להחלים = to recover from illness. החלמה = recovery. להבריא is similar but less common in speech."
      },
      {
        hebrew: "סימפטום",
        transliteration: "simptom",
        english: "symptom",
        level: "intermediate",
        example_he: "מה הסימפטומים שלך?",
        example_en: "What are your symptoms?",
        similar: [
          { word: "תסמין", note: "תסמין = symptom (the formal Hebrew word)" },
          { word: "סימן", note: "סימן = sign/indication (general)" }
        ],
        usage_note: "סימפטום is the common word (from English). תסמין is the formal Hebrew equivalent. Both are used."
      },
      {
        hebrew: "קופת חולים",
        transliteration: "kupat kholim",
        english: "health fund / HMO",
        level: "intermediate",
        example_he: "באיזו קופת חולים אתה?",
        example_en: "Which health fund are you with?",
        similar: [
          { word: "ביטוח בריאות", note: "ביטוח בריאות = health insurance" },
          { word: "מרפאה", note: "מרפאה = clinic" }
        ],
        usage_note: "Israel has four קופות חולים (health funds): כללית, מכבי, מאוחדת, לאומית. Everyone must be in one."
      },
      {
        hebrew: "לשמור על",
        transliteration: "lishmor al",
        english: "to maintain / to take care of",
        level: "intermediate",
        example_he: "חשוב לשמור על אורח חיים בריא",
        example_en: "It's important to maintain a healthy lifestyle",
        similar: [
          { word: "לטפל ב", note: "לטפל ב = to treat/take care of (active care)" },
          { word: "להקפיד על", note: "להקפיד על = to be strict about / make sure to" }
        ],
        usage_note: "לשמור על = to maintain/preserve. לטפל ב = to actively treat/care for. להקפיד על = to be diligent about."
      },
      {
        hebrew: "מיון",
        transliteration: "miyun",
        english: "emergency room / triage",
        level: "advanced",
        example_he: "לקחו אותו למיון אחרי התאונה",
        example_en: "They took him to the ER after the accident",
        similar: [
          { word: "חדר מיון", note: "חדר מיון = emergency room (full term)" },
          { word: "בית חולים", note: "בית חולים = hospital" }
        ],
        usage_note: "מיון is short for חדר מיון (ER). Very common in speech. בית חולים = hospital."
      },
      {
        hebrew: "אלרגיה",
        transliteration: "alergya",
        english: "allergy",
        level: "intermediate",
        example_he: "יש לי אלרגיה לאגוזים",
        example_en: "I have a nut allergy",
        similar: [
          { word: "רגישות", note: "רגישות = sensitivity (milder than allergy)" },
          { word: "תגובה אלרגית", note: "תגובה אלרגית = allergic reaction" }
        ],
        usage_note: "אלרגיה is used as-is from English. רגישות = sensitivity (could be food sensitivity, not full allergy)."
      },
      {
        hebrew: "להתאמן",
        transliteration: "lehit'amen",
        english: "to exercise / to work out",
        level: "intermediate",
        example_he: "אני מתאמן שלוש פעמים בשבוע",
        example_en: "I work out three times a week",
        similar: [
          { word: "להתעמל", note: "להתעמל = to do gymnastics/exercise (lighter)" },
          { word: "לעשות ספורט", note: "לעשות ספורט = to do sports (general)" }
        ],
        usage_note: "להתאמן = to train/work out (serious). להתעמל = lighter exercise/gymnastics. לעשות ספורט = general sports."
      },
      {
        hebrew: "לחץ",
        transliteration: "lakhats",
        english: "pressure / stress",
        level: "intermediate",
        example_he: "אני תחת לחץ גדול בעבודה",
        example_en: "I'm under a lot of pressure at work",
        similar: [
          { word: "מתח", note: "מתח = tension/stress (emotional)" },
          { word: "עומס", note: "עומס = overload/burden" }
        ],
        usage_note: "לחץ = pressure (external). מתח = tension/stress (internal feeling). לחץ דם = blood pressure."
      },
      {
        hebrew: "חיסון",
        transliteration: "khisun",
        english: "vaccination / immunization",
        level: "intermediate",
        example_he: "קיבלתי חיסון נגד שפעת",
        example_en: "I got a flu vaccination",
        similar: [
          { word: "זריקה", note: "זריקה = injection/shot (the physical act)" },
          { word: "חיסון דחף", note: "חיסון דחף = booster shot" }
        ],
        usage_note: "חיסון = vaccine/vaccination. זריקה = injection (any shot). להתחסן = to get vaccinated."
      },
      {
        hebrew: "תזונה",
        transliteration: "tzuna",
        english: "nutrition / diet",
        level: "intermediate",
        example_he: "תזונה נכונה חשובה לבריאות",
        example_en: "Proper nutrition is important for health",
        similar: [
          { word: "דיאטה", note: "דיאטה = diet (weight loss focused)" },
          { word: "אכילה", note: "אכילה = eating (the act)" }
        ],
        usage_note: "תזונה = nutrition (scientific/health). דיאטה = diet (usually for weight loss). תזונאי = nutritionist."
      }
    ]
  },

  technology: {
    name: "Technology & Digital",
    nameHe: "טכנולוגיה ודיגיטל",
    icon: "💻",
    color: "#4a5568",
    words: [
      {
        hebrew: "אפליקציה",
        transliteration: "aplikatsia",
        english: "app / application",
        level: "intermediate",
        example_he: "הורדתי אפליקציה חדשה לניהול משימות",
        example_en: "I downloaded a new task management app",
        similar: [
          { word: "יישום", note: "יישום = application (formal Hebrew term, also means 'implementation')" },
          { word: "תוכנה", note: "תוכנה = software (broader)" }
        ],
        usage_note: "אפליקציה (or אפליקצייה) is what everyone says. יישום is the formal Hebrew but sounds stiff for apps."
      },
      {
        hebrew: "לגלוש",
        transliteration: "liglosh",
        english: "to browse / to surf",
        level: "intermediate",
        example_he: "בזבזתי שעה בלגלוש באינטרנט",
        example_en: "I wasted an hour browsing the internet",
        similar: [
          { word: "לחפש", note: "לחפש = to search (with purpose)" },
          { word: "לגלוש באינטרנט", note: "לגלוש = to surf/browse (casual, aimless)" }
        ],
        usage_note: "לגלוש originally means to surf/ski/slide. Now commonly used for internet browsing. לגלוש ברשת = to browse the web."
      },
      {
        hebrew: "לעדכן",
        transliteration: "le'adken",
        english: "to update",
        level: "intermediate",
        example_he: "צריך לעדכן את המערכת לגרסה החדשה",
        example_en: "We need to update the system to the new version",
        similar: [
          { word: "לשדרג", note: "לשדרג = to upgrade (bigger improvement)" },
          { word: "לתקן", note: "לתקן = to fix/repair" }
        ],
        usage_note: "לעדכן = to update (software, information, a person). לשדרג = to upgrade (hardware, plan, quality)."
      },
      {
        hebrew: "סיסמה",
        transliteration: "sisma",
        english: "password",
        level: "intermediate",
        example_he: "שכחתי את הסיסמה שלי",
        example_en: "I forgot my password",
        similar: [
          { word: "קוד", note: "קוד = code (PIN, access code)" },
          { word: "שם משתמש", note: "שם משתמש = username" }
        ],
        usage_note: "סיסמה = password. Also means 'slogan/motto'. לאפס סיסמה = to reset a password."
      },
      {
        hebrew: "לשתף",
        transliteration: "leshatef",
        english: "to share",
        level: "intermediate",
        example_he: "תשתף אותי בקובץ הזה בגוגל דרייב",
        example_en: "Share this file with me on Google Drive",
        similar: [
          { word: "לשלוח", note: "לשלוח = to send (one direction)" },
          { word: "להעביר", note: "להעביר = to transfer/forward" }
        ],
        usage_note: "לשתף = to share (files, content, feelings). שיתוף פעולה = collaboration. לשתף פעולה = to cooperate."
      },
      {
        hebrew: "מסך",
        transliteration: "masakh",
        english: "screen",
        level: "intermediate",
        example_he: "המסך של הטלפון שלי נסדק",
        example_en: "My phone screen cracked",
        similar: [
          { word: "תצוגה", note: "תצוגה = display (technical)" },
          { word: "צג", note: "צג = monitor (computer screen)" }
        ],
        usage_note: "מסך = screen (phone, TV, cinema). צג = computer monitor. זמן מסך = screen time."
      },
      {
        hebrew: "בינה מלאכותית",
        transliteration: "bina melakhutit",
        english: "artificial intelligence (AI)",
        level: "advanced",
        example_he: "בינה מלאכותית משנה את עולם העבודה",
        example_en: "AI is changing the world of work",
        similar: [
          { word: "למידת מכונה", note: "למידת מכונה = machine learning" },
          { word: "אוטומציה", note: "אוטומציה = automation" }
        ],
        usage_note: "בינה מלאכותית or just AI (אי-איי). Very hot topic in Israeli tech. בינה מלאכותית גנרטיבית = generative AI."
      },
      {
        hebrew: "לאחסן",
        transliteration: "le'akhsen",
        english: "to store / to save (data)",
        level: "intermediate",
        example_he: "אני מאחסן את כל התמונות בענן",
        example_en: "I store all my photos in the cloud",
        similar: [
          { word: "לשמור", note: "לשמור = to save (a file, also to guard)" },
          { word: "לגבות", note: "לגבות = to back up (data)" }
        ],
        usage_note: "לאחסן = to store (data, goods). לשמור = to save (a file). לגבות = to back up. אחסון בענן = cloud storage."
      },
      {
        hebrew: "לפרוץ",
        transliteration: "lifróts",
        english: "to hack / to break in",
        level: "advanced",
        example_he: "האקרים פרצו למערכת של החברה",
        example_en: "Hackers broke into the company's system",
        similar: [
          { word: "לחדור", note: "לחדור = to penetrate (more formal)" },
          { word: "לפצח", note: "לפצח = to crack (a code, password)" }
        ],
        usage_note: "לפרוץ = to break in (physically or digitally). פריצה = a break-in/hack. האקר = hacker."
      },
      {
        hebrew: "להוריד",
        transliteration: "lehorid",
        english: "to download",
        level: "intermediate",
        example_he: "הורדתי את הקובץ מהאימייל",
        example_en: "I downloaded the file from the email",
        similar: [
          { word: "להעלות", note: "להעלות = to upload (opposite direction)" },
          { word: "להתקין", note: "להתקין = to install" }
        ],
        usage_note: "להוריד = to download (also: to lower, to take down). להעלות = to upload (also: to raise). Context is key."
      },
      {
        hebrew: "קישור",
        transliteration: "kishur",
        english: "link",
        level: "intermediate",
        example_he: "תשלח לי קישור לאתר",
        example_en: "Send me a link to the website",
        similar: [
          { word: "לינק", note: "לינק = link (English loanword, very common in speech)" },
          { word: "כתובת", note: "כתובת = address (URL or physical)" }
        ],
        usage_note: "קישור is the Hebrew word. לינק is the English loanword everyone uses. Both are fine."
      },
      {
        hebrew: "רשת",
        transliteration: "reshet",
        english: "network / web",
        level: "intermediate",
        example_he: "אין לי חיבור לרשת כרגע",
        example_en: "I don't have a network connection right now",
        similar: [
          { word: "אינטרנט", note: "אינטרנט = internet (specific)" },
          { word: "רשת חברתית", note: "רשת חברתית = social network" }
        ],
        usage_note: "רשת = network (wifi, social, TV). ברשת = online. רשת חברתית = social network."
      },
      {
        hebrew: "נתונים",
        transliteration: "netunim",
        english: "data",
        level: "intermediate",
        example_he: "ניתוח הנתונים מראה מגמה חיובית",
        example_en: "The data analysis shows a positive trend",
        similar: [
          { word: "מידע", note: "מידע = information (processed, meaningful)" },
          { word: "דאטה", note: "דאטה = data (English loanword, common in tech)" }
        ],
        usage_note: "נתונים = data (raw). מידע = information (processed). In tech, people often say דאטה. מסד נתונים = database."
      },
      {
        hebrew: "לקרוס",
        transliteration: "likros",
        english: "to crash (system)",
        level: "advanced",
        example_he: "המחשב קרס באמצע העבודה",
        example_en: "The computer crashed in the middle of work",
        similar: [
          { word: "להיתקע", note: "להיתקע = to freeze/get stuck" },
          { word: "באג", note: "באג = bug (software error)" }
        ],
        usage_note: "לקרוס = to crash/collapse (system, person, economy). להיתקע = to freeze/get stuck. המערכת קרסה = the system crashed."
      },
      {
        hebrew: "ענן",
        transliteration: "anan",
        english: "cloud (computing)",
        level: "intermediate",
        example_he: "כל המסמכים שלנו בענן",
        example_en: "All our documents are in the cloud",
        similar: [
          { word: "שרת", note: "שרת = server" },
          { word: "מחשוב ענן", note: "מחשוב ענן = cloud computing" }
        ],
        usage_note: "ענן = cloud (weather and computing). מחשוב ענן = cloud computing. שירותי ענן = cloud services."
      }
    ]
  },
  emotions: {
    name: "Emotions & Relationships",
    nameHe: "רגשות ויחסים",
    icon: "❤️",
    color: "#b83280",
    words: [
      {
        hebrew: "לאהוב",
        transliteration: "le'ehov",
        english: "to love",
        level: "intermediate",
        example_he: "אני אוהב אותך",
        example_en: "I love you",
        similar: [
          { word: "לחבב", note: "לחבב = to like/be fond of (lighter than love)" },
          { word: "להעריץ", note: "להעריץ = to admire/adore (stronger, fan-like)" }
        ],
        usage_note: "לאהוב = to love (people, things, activities). אני אוהב שוקולד = I love chocolate. לחבב is milder — to like/be fond of."
      },
      {
        hebrew: "לריב",
        transliteration: "lariv",
        english: "to fight / to argue",
        level: "intermediate",
        example_he: "הם רבו על דברים קטנים",
        example_en: "They fought over small things",
        similar: [
          { word: "להתווכח", note: "להתווכח = to argue/debate (less aggressive)" },
          { word: "להילחם", note: "להילחם = to fight (physical or war)" }
        ],
        usage_note: "לריב = to quarrel/argue (personal). להתווכח = to debate/argue (can be intellectual). להילחם = to fight (physical/military)."
      },
      {
        hebrew: "להתגעגע",
        transliteration: "lehitga'age'a",
        english: "to miss (someone/something)",
        level: "intermediate",
        example_he: "אני מתגעגע לארץ כשאני בחו״ל",
        example_en: "I miss Israel when I'm abroad",
        similar: [
          { word: "להשתוקק", note: "להשתוקק = to long for/yearn (more intense, literary)" },
          { word: "לפספס", note: "לפספס = to miss (an event, bus — NOT emotional)" }
        ],
        usage_note: "להתגעגע = to miss emotionally. לפספס = to miss physically (a bus, deadline, event). Very different!"
      },
      {
        hebrew: "לסמוך על",
        transliteration: "lismokh al",
        english: "to trust / to rely on",
        level: "intermediate",
        example_he: "אני סומך עליך לגמרי",
        example_en: "I trust you completely",
        similar: [
          { word: "לבטוח ב", note: "לבטוח ב = to trust (more formal/deep)" },
          { word: "להאמין ל", note: "להאמין ל = to believe (what someone says)" }
        ],
        usage_note: "לסמוך על = to rely on/trust (practical). לבטוח ב = to trust (deeper, emotional). להאמין ל = to believe someone."
      },
      {
        hebrew: "לפחד",
        transliteration: "lefakhed",
        english: "to be afraid / to fear",
        level: "intermediate",
        example_he: "אני פוחד מגבהים",
        example_en: "I'm afraid of heights",
        similar: [
          { word: "לחשוש", note: "לחשוש = to worry/be concerned (milder)" },
          { word: "להיבהל", note: "להיבהל = to be startled/frightened (sudden)" }
        ],
        usage_note: "לפחד = ongoing fear. לחשוש = to worry/be apprehensive. להיבהל = to be startled/scared suddenly."
      },
      {
        hebrew: "להתאכזב",
        transliteration: "lehit'akhzev",
        english: "to be disappointed",
        level: "intermediate",
        example_he: "התאכזבתי מהתוצאות",
        example_en: "I was disappointed by the results",
        similar: [
          { word: "לאכזב", note: "לאכזב = to disappoint (someone else)" },
          { word: "להיות מאוכזב", note: "מאוכזב = disappointed (adjective)" }
        ],
        usage_note: "להתאכזב = to be disappointed (yourself). לאכזב = to disappoint (others). אל תאכזב אותי = don't disappoint me."
      },
      {
        hebrew: "להתחבר",
        transliteration: "lehitkhabér",
        english: "to connect / to relate to",
        level: "advanced",
        example_he: "אני ממש מתחבר למוזיקה הזאת",
        example_en: "I really connect with this music",
        similar: [
          { word: "להזדהות עם", note: "להזדהות עם = to identify with (deeper)" },
          { word: "להתיידד", note: "להתיידד = to become friends" }
        ],
        usage_note: "להתחבר is very Israeli slang for 'to relate to / vibe with'. אני לא מתחבר לזה = I don't relate to that / it's not my thing."
      },
      {
        hebrew: "לכעוס",
        transliteration: "lik'os",
        english: "to be angry",
        level: "intermediate",
        example_he: "אל תכעס עליי, לא התכוונתי",
        example_en: "Don't be angry at me, I didn't mean it",
        similar: [
          { word: "להתעצבן", note: "להתעצבן = to get annoyed/irritated (milder)" },
          { word: "להשתולל", note: "להשתולל = to go crazy/rage (extreme)" }
        ],
        usage_note: "לכעוס = to be angry (standard). להתעצבן = to get annoyed (lighter). להזדעזע = to be outraged."
      },
      {
        hebrew: "מערכת יחסים",
        transliteration: "ma'arekhet yakhasim",
        english: "relationship",
        level: "intermediate",
        example_he: "הם במערכת יחסים כבר שלוש שנים",
        example_en: "They've been in a relationship for three years",
        similar: [
          { word: "זוגיות", note: "זוגיות = couplehood/partnership (romantic)" },
          { word: "קשר", note: "קשר = connection/bond (can be any relationship)" }
        ],
        usage_note: "מערכת יחסים = relationship (romantic or professional). זוגיות = specifically romantic partnership. קשר = connection/bond."
      },
      {
        hebrew: "להתפשר",
        transliteration: "lehitpasher",
        english: "to compromise",
        level: "advanced",
        example_he: "שני הצדדים צריכים להתפשר",
        example_en: "Both sides need to compromise",
        similar: [
          { word: "לוותר", note: "לוותר = to give up/concede (one-sided)" },
          { word: "להגיע להסכמה", note: "להגיע להסכמה = to reach an agreement" }
        ],
        usage_note: "להתפשר = mutual compromise. לוותר = one side gives up. פשרה = compromise (noun)."
      },
      {
        hebrew: "להעריך",
        transliteration: "leha'arikh",
        english: "to appreciate / to estimate",
        level: "intermediate",
        example_he: "אני מעריך את העזרה שלך",
        example_en: "I appreciate your help",
        similar: [
          { word: "להוקיר", note: "להוקיר = to esteem/value (very formal)" },
          { word: "לכבד", note: "לכבד = to respect/honor" }
        ],
        usage_note: "להעריך = to appreciate AND to estimate. Context determines meaning. אני מעריך ש = I estimate that."
      },
      {
        hebrew: "להתאהב",
        transliteration: "lehit'ahev",
        english: "to fall in love",
        level: "intermediate",
        example_he: "התאהבתי בה ממבט ראשון",
        example_en: "I fell in love with her at first sight",
        similar: [
          { word: "לאהוב", note: "לאהוב = to love (ongoing state). להתאהב = to fall in love (the process)" },
          { word: "להימשך ל", note: "להימשך ל = to be attracted to (physical/initial)" }
        ],
        usage_note: "להתאהב = the process of falling in love. לאהוב = the state of loving. להימשך = to be attracted."
      },
      {
        hebrew: "לסלוח",
        transliteration: "lislo'akh",
        english: "to forgive",
        level: "intermediate",
        example_he: "סליחה, אתה יכול לסלוח לי?",
        example_en: "Sorry, can you forgive me?",
        similar: [
          { word: "להתנצל", note: "להתנצל = to apologize (the act of saying sorry)" },
          { word: "למחול", note: "למחול = to forgive (more formal/literary)" }
        ],
        usage_note: "לסלוח = to forgive (common). למחול = to forgive (formal, religious context). להתנצל = to apologize."
      },
      {
        hebrew: "גאווה",
        transliteration: "ga'ava",
        english: "pride",
        level: "intermediate",
        example_he: "אני מלא גאווה בהישגים שלך",
        example_en: "I'm full of pride in your achievements",
        similar: [
          { word: "גאה", note: "גאה = proud (adjective)" },
          { word: "יהירות", note: "יהירות = arrogance (negative pride)" }
        ],
        usage_note: "גאווה = pride (positive). יהירות = arrogance (negative). מצעד הגאווה = Pride parade."
      },
      {
        hebrew: "בדידות",
        transliteration: "bdidut",
        english: "loneliness",
        level: "advanced",
        example_he: "הרגשתי בדידות אחרי המעבר לעיר חדשה",
        example_en: "I felt loneliness after moving to a new city",
        similar: [
          { word: "בודד", note: "בודד = lonely/alone (adjective)" },
          { word: "לבד", note: "לבד = alone (not necessarily lonely)" }
        ],
        usage_note: "בדידות = loneliness (emotional). לבד = alone (physical state, not negative). אני לבד = I'm alone. אני בודד = I'm lonely."
      },
      {
        hebrew: "לקנא",
        transliteration: "lekane",
        english: "to be jealous / to envy",
        level: "intermediate",
        example_he: "אל תקנא באחרים, תתמקד בעצמך",
        example_en: "Don't be jealous of others, focus on yourself",
        similar: [
          { word: "קנאה", note: "קנאה = jealousy/envy (noun)" },
          { word: "חמדנות", note: "חמדנות = greed/covetousness" }
        ],
        usage_note: "לקנא = to envy/be jealous. Works for both romantic jealousy and general envy. קנאי = zealot (different meaning!)."
      }
    ]
  }
};


// Conversation scenarios for Conversation mode
const CONVERSATIONS = {
  restaurant: {
    topic: "food",
    title: "Ordering at a Restaurant",
    titleHe: "הזמנה במסעדה",
    exchanges: [
      {
        speaker: "waiter",
        line_he: "ערב טוב! שולחן לכמה אנשים?",
        line_en: "Good evening! A table for how many?",
        options: [
          { he: "שולחן לשניים, בבקשה", en: "A table for two, please", correct: true },
          { he: "אני רוצה לבשל", en: "I want to cook", correct: false },
          { he: "החשבון, בבקשה", en: "The bill, please", correct: false },
          { he: "שולחן לשניים, תודה רבה", en: "A table for two, thank you", correct: true }
        ]
      },
      {
        speaker: "waiter",
        line_he: "הנה התפריט. אתם מוכנים להזמין או שתרצו עוד כמה דקות?",
        line_en: "Here's the menu. Are you ready to order or would you like a few more minutes?",
        options: [
          { he: "נצטרך עוד כמה דקות, תודה", en: "We'll need a few more minutes, thanks", correct: true },
          { he: "כן, אנחנו מוכנים להזמין", en: "Yes, we're ready to order", correct: true },
          { he: "אני לא רעב", en: "I'm not hungry", correct: false },
          { he: "מה אתה ממליץ?", en: "What do you recommend?", correct: true }
        ]
      },
      {
        speaker: "waiter",
        line_he: "המנה המיוחדת שלנו היום היא סלמון צלוי עם ירקות. מעולה!",
        line_en: "Our special today is grilled salmon with vegetables. Excellent!",
        options: [
          { he: "נשמע מצוין, אקח את זה", en: "Sounds great, I'll take that", correct: true },
          { he: "יש לכם אפשרויות טבעוניות?", en: "Do you have vegan options?", correct: true },
          { he: "אני אלרגי לדגים, מה עוד יש?", en: "I'm allergic to fish, what else is there?", correct: true },
          { he: "אני רוצה פיצה", en: "I want pizza", correct: false }
        ]
      },
      {
        speaker: "waiter",
        line_he: "תרצו משהו לשתות?",
        line_en: "Would you like something to drink?",
        options: [
          { he: "כוס יין אדום, בבקשה", en: "A glass of red wine, please", correct: true },
          { he: "מים, בבקשה", en: "Water, please", correct: true },
          { he: "לא תודה, רק אוכל", en: "No thanks, just food", correct: true },
          { he: "אני שותה בבית", en: "I drink at home", correct: false }
        ]
      },
      {
        speaker: "waiter",
        line_he: "הנה המנות שלכם. בתיאבון!",
        line_en: "Here are your dishes. Bon appétit!",
        options: [
          { he: "תודה רבה, נראה נהדר!", en: "Thank you, looks wonderful!", correct: true },
          { he: "תודה! אפשר גם קצת לחם?", en: "Thanks! Can we also get some bread?", correct: true },
          { he: "זה לא מה שהזמנתי", en: "This isn't what I ordered", correct: true },
          { he: "אני הולך הביתה", en: "I'm going home", correct: false }
        ]
      }
    ]
  },
  office: {
    topic: "business",
    title: "First Day at Work",
    titleHe: "יום ראשון בעבודה",
    exchanges: [
      {
        speaker: "colleague",
        line_he: "היי, אתה העובד החדש? אני דנה, נעים מאוד!",
        line_en: "Hey, are you the new employee? I'm Dana, nice to meet you!",
        options: [
          { he: "כן, אני שמעון. נעים מאוד, דנה!", en: "Yes, I'm Simon. Nice to meet you, Dana!", correct: true },
          { he: "נעים להכיר! אני מתחיל היום בצוות הפיתוח", en: "Nice to meet you! I'm starting today on the dev team", correct: true },
          { he: "לא, אני לא עובד פה", en: "No, I don't work here", correct: false },
          { he: "שלום, מה נשמע?", en: "Hi, how are you?", correct: true }
        ]
      },
      {
        speaker: "colleague",
        line_he: "מגניב! אני בצוות השיווק. בוא, אני אראה לך איפה המטבח והחדר שלך.",
        line_en: "Cool! I'm on the marketing team. Come, I'll show you where the kitchen and your room are.",
        options: [
          { he: "תודה רבה, אני מעריך את זה!", en: "Thank you so much, I appreciate it!", correct: true },
          { he: "מעולה, תודה! איפה יושב הצוות שלי?", en: "Great, thanks! Where does my team sit?", correct: true },
          { he: "אני כבר יודע", en: "I already know", correct: false },
          { he: "אחלה, בוא נלך", en: "Awesome, let's go", correct: true }
        ]
      },
      {
        speaker: "colleague",
        line_he: "אגב, יש ישיבת צוות כל יום ראשון בעשר. המנהל שלך, יוסי, ממש נחמד.",
        line_en: "By the way, there's a team meeting every Sunday at ten. Your manager, Yossi, is really nice.",
        options: [
          { he: "טוב לדעת, תודה! אני צריך להכין משהו לישיבה?", en: "Good to know, thanks! Do I need to prepare anything for the meeting?", correct: true },
          { he: "סבבה, אני אהיה שם", en: "Cool, I'll be there", correct: true },
          { he: "אני לא אוהב ישיבות", en: "I don't like meetings", correct: false },
          { he: "מצוין, כבר קבעתי תור עם יוסי להיכרות", en: "Great, I already set up a meeting with Yossi to get acquainted", correct: true }
        ]
      },
      {
        speaker: "colleague",
        line_he: "רוצה לצאת לארוחת צהריים ביחד? יש מסעדה טובה ממש ליד המשרד.",
        line_en: "Want to go out for lunch together? There's a good restaurant right near the office.",
        options: [
          { he: "בכיף! באיזו שעה?", en: "With pleasure! What time?", correct: true },
          { he: "אשמח, תודה על ההזמנה!", en: "I'd love to, thanks for the invitation!", correct: true },
          { he: "אני הבאתי אוכל מהבית, אבל אולי מחר?", en: "I brought food from home, but maybe tomorrow?", correct: true },
          { he: "אני לא אוכל", en: "I don't eat", correct: false }
        ]
      }
    ]
  },
  doctor: {
    topic: "health",
    title: "At the Doctor's Office",
    titleHe: "אצל הרופא",
    exchanges: [
      {
        speaker: "doctor",
        line_he: "שלום, מה מביא אותך אליי היום?",
        line_en: "Hello, what brings you to me today?",
        options: [
          { he: "אני לא מרגיש טוב כבר כמה ימים", en: "I haven't been feeling well for a few days", correct: true },
          { he: "יש לי כאב ראש חזק שלא עובר", en: "I have a strong headache that won't go away", correct: true },
          { he: "באתי לבדיקה שגרתית", en: "I came for a routine check-up", correct: true },
          { he: "אני בסדר גמור", en: "I'm perfectly fine", correct: false }
        ]
      },
      {
        speaker: "doctor",
        line_he: "מאיזה אזור הכאב? ומתי זה התחיל?",
        line_en: "Which area is the pain in? And when did it start?",
        options: [
          { he: "הכאב בצד ימין של הראש, התחיל לפני שלושה ימים", en: "The pain is on the right side of my head, started three days ago", correct: true },
          { he: "זה התחיל אחרי שישבתי הרבה שעות מול המחשב", en: "It started after I sat many hours in front of the computer", correct: true },
          { he: "אני לא יודע", en: "I don't know", correct: false },
          { he: "כאב חזק מאחורי העיניים, כבר שבוע", en: "Strong pain behind the eyes, for a week already", correct: true }
        ]
      },
      {
        speaker: "doctor",
        line_he: "הבנתי. יש לך עוד סימפטומים? חום, בחילה, סחרחורת?",
        line_en: "I see. Do you have other symptoms? Fever, nausea, dizziness?",
        options: [
          { he: "כן, גם קצת סחרחורת בבקרים", en: "Yes, also a bit of dizziness in the mornings", correct: true },
          { he: "לא, רק הכאב ראש", en: "No, just the headache", correct: true },
          { he: "אני מרגיש עייפות כללית ואין לי תיאבון", en: "I feel general fatigue and have no appetite", correct: true },
          { he: "אני רוצה ללכת הביתה", en: "I want to go home", correct: false }
        ]
      },
      {
        speaker: "doctor",
        line_he: "אני רושם לך בדיקת דם ותרופה לכאבים. תחזור אליי עם התוצאות.",
        line_en: "I'm prescribing a blood test and pain medication. Come back to me with the results.",
        options: [
          { he: "תודה, רופא. איפה אפשר לעשות את הבדיקה?", en: "Thanks, doctor. Where can I do the test?", correct: true },
          { he: "כמה פעמים ביום לקחת את התרופה?", en: "How many times a day should I take the medication?", correct: true },
          { he: "בסדר, תודה רבה על העזרה", en: "Okay, thank you very much for the help", correct: true },
          { he: "אני לא רוצה תרופות", en: "I don't want medication", correct: false }
        ]
      }
    ]
  },
  directions: {
    topic: "travel",
    title: "Asking for Directions",
    titleHe: "שואלים כיוונים",
    exchanges: [
      {
        speaker: "stranger",
        line_he: "כן, אפשר לעזור לך?",
        line_en: "Yes, can I help you?",
        options: [
          { he: "סליחה, איך מגיעים לתחנה המרכזית?", en: "Excuse me, how do I get to the central station?", correct: true },
          { he: "אני מחפש את רחוב דיזנגוף, אתה יודע איפה זה?", en: "I'm looking for Dizengoff Street, do you know where it is?", correct: true },
          { he: "שלום, אני תייר ואני קצת אבוד", en: "Hello, I'm a tourist and I'm a bit lost", correct: true },
          { he: "לא, תודה", en: "No, thanks", correct: false }
        ]
      },
      {
        speaker: "stranger",
        line_he: "בטח! תלך ישר עד הרמזור, ואז תפנה שמאלה. זה בערך חמש דקות הליכה.",
        line_en: "Sure! Go straight to the traffic light, then turn left. It's about a five-minute walk.",
        options: [
          { he: "תודה רבה! ואחרי שאני פונה שמאלה?", en: "Thank you! And after I turn left?", correct: true },
          { he: "אפשר גם להגיע באוטובוס?", en: "Can I also get there by bus?", correct: true },
          { he: "מעולה, תודה!", en: "Great, thanks!", correct: true },
          { he: "אני לא מבין", en: "I don't understand", correct: false }
        ]
      },
      {
        speaker: "stranger",
        line_he: "אחרי שמאלה, תמשיך ישר ותראה את התחנה בצד ימין. אי אפשר לפספס.",
        line_en: "After the left, keep going straight and you'll see the station on the right side. You can't miss it.",
        options: [
          { he: "תודה רבה, אתה הצלת אותי!", en: "Thank you so much, you saved me!", correct: true },
          { he: "אחלה, תודה! יום טוב!", en: "Awesome, thanks! Have a good day!", correct: true },
          { he: "וכמה זמן לוקח ברגל?", en: "And how long does it take on foot?", correct: true },
          { he: "אני אקח מונית", en: "I'll take a taxi", correct: false }
        ]
      }
    ]
  },
  techsupport: {
    topic: "technology",
    title: "Tech Problem at Work",
    titleHe: "בעיה טכנית בעבודה",
    exchanges: [
      {
        speaker: "IT",
        line_he: "תמיכה טכנית, שלום. מה הבעיה?",
        line_en: "Tech support, hello. What's the problem?",
        options: [
          { he: "המחשב שלי קרס ואני לא מצליח להפעיל אותו מחדש", en: "My computer crashed and I can't restart it", correct: true },
          { he: "אני לא מצליח להתחבר לרשת כבר שעה", en: "I can't connect to the network for an hour now", correct: true },
          { he: "שכחתי את הסיסמה שלי", en: "I forgot my password", correct: true },
          { he: "הכל עובד מצוין", en: "Everything works great", correct: false }
        ]
      },
      {
        speaker: "IT",
        line_he: "הבנתי. ניסית לכבות ולהדליק מחדש?",
        line_en: "I see. Did you try turning it off and on again?",
        options: [
          { he: "כן, ניסיתי כבר שלוש פעמים ולא עוזר", en: "Yes, I tried three times already and it doesn't help", correct: true },
          { he: "לא, אנסה עכשיו", en: "No, I'll try now", correct: true },
          { he: "כן, אחרי ההפעלה מחדש המסך נשאר שחור", en: "Yes, after restarting the screen stays black", correct: true },
          { he: "מה זה לכבות?", en: "What does turning off mean?", correct: false }
        ]
      },
      {
        speaker: "IT",
        line_he: "אוקיי, אני אעלה אליך לקומה. באיזה חדר אתה יושב?",
        line_en: "Okay, I'll come up to your floor. Which room are you in?",
        options: [
          { he: "אני בקומה שלוש, חדר 305", en: "I'm on the third floor, room 305", correct: true },
          { he: "תודה רבה! אני ליד המטבח בקומה שנייה", en: "Thank you! I'm near the kitchen on the second floor", correct: true },
          { he: "מעולה, אני אחכה לך", en: "Great, I'll wait for you", correct: true },
          { he: "אני לא יודע", en: "I don't know", correct: false }
        ]
      }
    ]
  }
};