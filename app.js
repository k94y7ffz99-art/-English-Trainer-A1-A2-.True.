const A1_TOPICS = [
  "Greetings and Farewells","Personal Pronouns","To Be (affirmative)","To Be (negative)","To Be (questions)","Have Got","Sentence Structure (subject + verb + object)","Present Simple","Possessive Adjectives","Who vs What","Singular and Plural Nouns","Prepositions of Place","Question Words","Possessive 's","Imperatives","General Questions","Why / Because","And / But / Or","Numbers and Time","Months and Seasons","Object Pronouns","Shops and Places","Prepositions of Movement","Reasons (to + verb)","This / These","That / Those","Grammar structures this/that/these/those","Countable and Uncountable Nouns","Little / Few","Would Like","Adverbs of Manner","Future Simple","Like / Love / Hate / Want","Past Simple Regular Verbs","Was / Were","Past Simple Questions and Negatives","Irregular Verbs","Irregular Verbs Part 2","Travel Vocabulary","Comparatives","Comparatives Part 2","Comparatives Long Adjectives","Modals and Revision","Should","Irregular Verbs Review","Health Vocabulary","A1 Revision","Final A1 Exam"
];

const A2_TOPICS = [
  "Present Perfect","Present Perfect with Ever and Never","Present Perfect with Just Already Yet","Present Perfect vs Past Simple","Going To","Future Arrangements","Will vs Going To","Must / Have To","Should vs Must","First Conditional","Second Conditional (basic)","Zero Conditional","Passive Voice (basic)","Reported Speech (basic)","Gerund vs Infinitive","Relative Clauses","Quantifiers","Articles Review","Travel English","Airport English","Hotel English","Restaurant English","Directions in a City","Work English","Job Interview English","Business English Basics","Emails and Messages","Phone Calls at Work","Meetings Vocabulary","Making Suggestions","Agreeing and Disagreeing","Apologising and Explaining","Requests and Offers","Permission and Prohibition","Comparatives and Superlatives Review","Adverbs of Frequency Review","Past Continuous","Past Continuous vs Past Simple","Used To (basic)","Too and Enough","So and Such","Either Neither Both","Reflexive Pronouns","Phrasal Verbs Intro","Health and Appointments","Shopping Problems","Money and Banking","Education Vocabulary","Technology Vocabulary","Environment Vocabulary","Stories and Narratives","A2 Revision Exam"
];

const WORD_BANK = [
  ["hello","привіт","Hello, I am Anna.","heh-LOH"],
  ["friend","друг","My friend is kind.","frend"],
  ["teacher","вчитель","The teacher speaks slowly.","TEE-cher"],
  ["question","питання","This question is easy.","KWES-chun"],
  ["answer","відповідь","Write your answer here.","AN-ser"],
  ["travel","подорожувати","We travel in summer.","TRA-vuhl"],
  ["work","працювати","I work in an office.","werk"],
  ["meeting","зустріч","The meeting starts at nine.","MEE-ting"],
  ["because","тому що","I study because I need English.","bi-KOZ"],
  ["should","слід","You should drink water.","shud"],
  ["quickly","швидко","She reads quickly.","KWIK-lee"],
  ["important","важливий","English is important for work.","im-POR-tent"],
  ["airport","аеропорт","The airport is near the city.","AIR-port"],
  ["interview","співбесіда","My interview is tomorrow.","IN-ter-vyoo"],
  ["experience","досвід","I have work experience.","ik-SPEER-ee-ens"]
];

const SPEAKING_SCENARIOS = [
  {
    title: "Introduce yourself",
    questions: [
      { q: "What is your name?", expected: ["my name is", "i am", "i'm"], tip: "Почни з My name is або I am." },
      { q: "Where are you from?", expected: ["from", "i am from", "i'm from"], tip: "Скажи I am from + країна або місто." },
      { q: "What do you do?", expected: ["i work", "i study", "student", "manager"], tip: "Назви роботу або навчання." }
    ]
  },
  {
    title: "Job interview",
    questions: [
      { q: "Tell me about your experience.", expected: ["experience", "worked", "work", "years"], tip: "Скажи про досвід: I have experience in..." },
      { q: "Why do you want this job?", expected: ["because", "want", "job", "learn"], tip: "Використай because для причини." },
      { q: "What are your strengths?", expected: ["i am", "good at", "strong", "responsible"], tip: "Назви 1-2 сильні сторони." }
    ]
  },
  {
    title: "Restaurant",
    questions: [
      { q: "Would you like a table for two?", expected: ["yes", "please", "table", "two"], tip: "Можна відповісти: Yes, a table for two, please." },
      { q: "What would you like to order?", expected: ["would like", "i want", "please"], tip: "Скажи I would like..." },
      { q: "Can I bring you anything else?", expected: ["yes", "no", "thank you", "water"], tip: "Ввічливо додай please або thank you." }
    ]
  },
  {
    title: "Airport",
    questions: [
      { q: "Can I see your passport?", expected: ["yes", "passport", "here", "sure"], tip: "Скажи: Sure, here is my passport." },
      { q: "Where are you flying today?", expected: ["to", "flying", "warsaw", "london"], tip: "Використай I am flying to..." },
      { q: "Do you have any luggage?", expected: ["yes", "no", "luggage", "bag"], tip: "Коротко скажи, чи маєш багаж." }
    ]
  },
  {
    title: "Hotel",
    questions: [
      { q: "Do you have a reservation?", expected: ["reservation", "yes", "booked", "room"], tip: "Скажи: Yes, I have a reservation." },
      { q: "How many nights will you stay?", expected: ["night", "nights", "stay"], tip: "Назви кількість ночей." },
      { q: "Can I have your name, please?", expected: ["my name is", "i am", "i'm"], tip: "Скажи ім'я повним реченням." }
    ]
  },
  {
    title: "Shopping",
    questions: [
      { q: "Can I help you?", expected: ["looking for", "need", "yes", "please"], tip: "Скажи, що шукаєш: I am looking for..." },
      { q: "What size do you need?", expected: ["size", "small", "medium", "large"], tip: "Назви розмір." },
      { q: "How would you like to pay?", expected: ["card", "cash", "pay"], tip: "Скажи: By card або In cash." }
    ]
  },
  {
    title: "Daily conversation",
    questions: [
      { q: "How was your day?", expected: ["good", "fine", "busy", "tired"], tip: "Скажи коротко про день." },
      { q: "What did you do yesterday?", expected: ["i went", "i worked", "i studied", "yesterday"], tip: "Використай Past Simple." },
      { q: "What are your plans for tomorrow?", expected: ["will", "going to", "tomorrow", "plan"], tip: "Використай will або going to." }
    ]
  },
  {
    title: "Media Buyer interview",
    questions: [
      { q: "What platforms have you worked with?", expected: ["facebook", "google", "tiktok", "meta", "platform"], tip: "Назви рекламні платформи." },
      { q: "How do you test creatives?", expected: ["test", "creative", "audience", "campaign"], tip: "Скажи про тест креативів або аудиторій." },
      { q: "What metrics do you track?", expected: ["cpa", "ctr", "roas", "conversion"], tip: "Назви метрики: CPA, CTR, ROAS." }
    ]
  },
  {
    title: "Living in Poland",
    questions: [
      { q: "Where do you live in Poland?", expected: ["live", "poland", "warsaw", "krakow", "wroclaw"], tip: "Скажи I live in..." },
      { q: "Do you speak Polish?", expected: ["speak", "polish", "little", "learning"], tip: "Можна сказати: I speak a little Polish." },
      { q: "What do you like about Poland?", expected: ["like", "poland", "city", "people", "work"], tip: "Скажи, що тобі подобається." }
    ]
  }
];

const state = {
  level: "A1",
  lessonIndex: 0,
  section: "quiz",
  view: "learn",
  speakingScenario: 0,
  speakingQuestion: 0,
  data: loadProgress()
};

let lastSpokenQuestionKey = "";

function lessons(level) {
  const topics = level === "A1" ? A1_TOPICS : A2_TOPICS;
  return topics.map((title, i) => ({
    id: `${level}-${i + 1}`,
    level,
    number: i + 1,
    title,
    explanation: explain(level, title),
    guide: studyGuide(level, title, i),
    cards: cardsFor(title, i),
    exercises: createExercises(level, title, i)
  }));
}

const ALL = { A1: lessons("A1"), A2: lessons("A2") };

function explain(level, title) {
  const low = title.toLowerCase();
  if (low.includes("present perfect")) return "Present Perfect описує досвід або результат: have/has + третя форма дієслова. Українською часто перекладаємо минулим часом, але в англійській важливий зв'язок із теперішнім.";
  if (low.includes("past simple")) return "Past Simple потрібен для завершених дій у минулому. У питаннях і запереченнях використовуємо did / did not, а основне дієслово повертається до базової форми.";
  if (low.includes("conditional")) return "Умовні речення показують умову і результат. У First Conditional говоримо про реальне майбутнє, у Second Conditional - про уявні або малоймовірні ситуації.";
  if (low.includes("passive")) return "Passive Voice ставить у центр дію або об'єкт: be + третя форма дієслова. Виконавця можна додати через by, якщо він важливий.";
  if (low.includes("reported")) return "Reported Speech передає чужі слова не дослівно. Часто змінюємо час, займенники та слова часу, щоб речення звучало природно.";
  if (low.includes("gerund")) return "Після деяких дієслів використовуємо -ing форму, після інших - інфінітив з to. Це треба запам'ятовувати через типові словосполучення.";
  if (low.includes("to be")) return "Дієслово to be означає бути. Воно змінюється як am, is, are у теперішньому часі та допомагає будувати твердження, заперечення і питання.";
  if (low.includes("pronoun")) return "Займенники замінюють іменники, щоб не повторювати їх у кожному реченні. Важливо обрати форму за роллю слова в реченні.";
  if (low.includes("question")) return "Питання в англійській мають чіткий порядок слів. Допоміжне дієслово або питальне слово зазвичай стоїть перед підметом.";
  return `${title} - тема рівня ${level}. Вивчи правило, звертай увагу на порядок слів і тренуй короткі речення. У вправах відповідь перевіряється одразу, а прогрес зберігається в браузері.`;
}

function studyGuide(level, title, seed) {
  const low = title.toLowerCase();
  const topic = topicProfile(low);
  const examples = exampleSet(topic.key, title, seed);
  const vocab = vocabSet(topic.key, title, seed);
  const explanation = topic.explanation || `${title} - це проста тема для щоденної англійської. Ми вчимо короткі речення, правильний порядок слів і слова, які часто потрібні в розмові.`;
  const usage = topic.usage || ["Коли хочемо сказати просту думку англійською.", "Коли ставимо коротке питання.", "Коли говоримо про себе, людей, місця або дії."];
  const formula = topic.formula || "Subject + verb + object / place / time";
  const mistakes = topic.mistakes || [
    ["I English study.", "I study English."],
    ["She like tea.", "She likes tea."],
    ["You are go?", "Do you go?"]
  ];
  return {
    title,
    explanation,
    usage,
    formula,
    examples,
    mistakes,
    vocab,
    table: {
      meaning: topic.meaning || shortMeaning(topic.key, title),
      when: topic.when || usage.map(item => item.replace(/^Коли /, "")).join("; "),
      formula,
      example: examples[0],
      mistake: mistakes[0]
    }
  };
}

function shortMeaning(key, title) {
  const meanings = {
    greetings: "Привітатися або попрощатися",
    pronouns: "Замінити ім'я людини або предмета",
    be: "Бути, знаходитися, описувати стан",
    have: "Мати щось",
    present: "Звички, факти, регулярні дії",
    questions: "Запитати інформацію",
    nouns: "Один предмет, багато предметів, кількість",
    prepositions: "Місце або рух",
    demonstratives: "Це / той / ці / ті",
    past: "Дія вже була в минулому",
    future: "План, рішення або майбутня дія",
    perfect: "Досвід або результат зараз",
    conditional: "Умова і результат",
    modals: "Можу, слід, треба, дозволено",
    passive: "Дія важливіша за виконавця",
    reported: "Переказ чужих слів",
    gerund: "Форма -ing або to + verb",
    relative: "Додаткова інформація про людину чи предмет",
    compare: "Порівняти речі або людей"
  };
  return meanings[key] || `Коротке правило для теми ${title}`;
}

function topicProfile(low) {
  if (low.includes("greeting") || low.includes("farewell")) return {
    key: "greetings",
    explanation: "Привітання і прощання потрібні на початку та в кінці розмови. Це найпростіший спосіб бути ввічливим англійською.",
    usage: ["Коли зустрічаємо людину.", "Коли починаємо коротку розмову.", "Коли прощаємося."],
    formula: "Hello / Hi + name. Goodbye / Bye + name.",
    mistakes: [["Good night, I arrive now.", "Good evening, I arrive now."], ["Bye-bye teacher.", "Goodbye, teacher."], ["How are you? - I am 20.", "How are you? - I am fine."]]
  };
  if (low.includes("pronoun")) return {
    key: "pronouns",
    explanation: "Займенники замінюють імена людей або предмети. Так речення стає коротшим і природнішим.",
    usage: ["Коли говоримо про себе: I.", "Коли говоримо до людини: you.", "Коли говоримо про інших: he, she, it, we, they."],
    formula: "Pronoun + verb + other words",
    mistakes: [["Me am happy.", "I am happy."], ["Her is my sister.", "She is my sister."], ["I see she.", "I see her."]]
  };
  if (low.includes("to be") || low.includes("was") || low.includes("were")) return {
    key: "be",
    explanation: "To be означає бути. Ми використовуємо його, щоб сказати хто ми, де ми або який хтось чи щось.",
    usage: ["Я є студент: I am a student.", "Вона вдома: She is at home.", "Вони були зайняті: They were busy."],
    formula: "Positive: I am / he is / they are. Negative: am not / is not / are not. Question: Am / Is / Are + subject?",
    mistakes: [["I are ready.", "I am ready."], ["She not is here.", "She is not here."], ["You are teacher?", "Are you a teacher?"]]
  };
  if (low.includes("have got")) return {
    key: "have",
    explanation: "Have got означає мати. Ми часто використовуємо це для сім'ї, речей, частин тіла та особистих предметів.",
    usage: ["Коли говоримо про речі.", "Коли говоримо про сім'ю.", "Коли питаємо, чи хтось щось має."],
    formula: "I / you / we / they have got. He / she / it has got. Have / Has + subject + got?",
    mistakes: [["She have got a car.", "She has got a car."], ["Have she got a phone?", "Has she got a phone?"], ["I has got time.", "I have got time."]]
  };
  if (low.includes("present simple") || low.includes("frequency")) return {
    key: "present",
    explanation: "Present Simple описує звички, факти і регулярні дії. Для he, she, it додаємо -s до дієслова.",
    usage: ["Коли дія повторюється.", "Коли це факт.", "Коли говоримо про розклад."],
    formula: "I / you / we / they + verb. He / she / it + verb + s. Question: Do / Does + subject + verb?",
    mistakes: [["She work every day.", "She works every day."], ["Does he likes tea?", "Does he like tea?"], ["I doesn't know.", "I don't know."]]
  };
  if (low.includes("question") || low.includes("who") || low.includes("what") || low.includes("why")) return {
    key: "questions",
    explanation: "Питальні слова допомагають отримати конкретну інформацію: хто, що, де, коли, чому або як.",
    usage: ["Коли питаємо про людину.", "Коли питаємо про предмет.", "Коли хочемо знати причину."],
    formula: "Question word + auxiliary verb + subject + main verb?",
    mistakes: [["What you do?", "What do you do?"], ["Why you are sad?", "Why are you sad?"], ["Who is this book?", "Whose book is this?"]]
  };
  if (low.includes("plural") || low.includes("countable") || low.includes("uncountable") || low.includes("little") || low.includes("few") || low.includes("quantifier")) return {
    key: "nouns",
    explanation: "Іменники можуть бути в однині або множині. Деякі речі можна рахувати, а деякі ні.",
    usage: ["Коли говоримо про один предмет.", "Коли говоримо про багато предметів.", "Коли кажемо скільки чогось є."],
    formula: "one book / two books. Countable: many, few. Uncountable: much, little.",
    mistakes: [["two childs", "two children"], ["many water", "much water"], ["a information", "some information"]]
  };
  if (low.includes("preposition") || low.includes("place") || low.includes("movement") || low.includes("directions")) return {
    key: "prepositions",
    explanation: "Прийменники показують місце або рух. Вони відповідають на питання де або куди.",
    usage: ["Коли кажемо, де предмет.", "Коли описуємо рух.", "Коли пояснюємо дорогу."],
    formula: "Subject + verb + preposition + place",
    mistakes: [["I am in home.", "I am at home."], ["Go in the left.", "Go to the left."], ["The book is in the table.", "The book is on the table."]]
  };
  if (low.includes("this") || low.includes("that") || low.includes("these") || low.includes("those")) return {
    key: "demonstratives",
    explanation: "This, that, these, those показують, про який предмет ми говоримо: близько чи далеко, один чи багато.",
    usage: ["This - один предмет близько.", "That - один предмет далеко.", "These / those - багато предметів."],
    formula: "This / That + singular noun. These / Those + plural noun.",
    mistakes: [["This books are new.", "These books are new."], ["Those car is red.", "That car is red."], ["These is my bag.", "This is my bag."]]
  };
  if (low.includes("past") || low.includes("irregular") || low.includes("used to")) return {
    key: "past",
    explanation: "Минулі часи потрібні, щоб говорити про дії, які вже закінчилися. Часто додаємо слово часу: yesterday, last week, ago.",
    usage: ["Коли дія була вчора.", "Коли розповідаємо історію.", "Коли питаємо про минуле."],
    formula: "Positive: subject + past verb. Negative: subject + did not + verb. Question: Did + subject + verb?",
    mistakes: [["Did you went?", "Did you go?"], ["I didn't visited.", "I didn't visit."], ["She goed home.", "She went home."]]
  };
  if (low.includes("future") || low.includes("going to") || low.includes("arrangement") || low.includes("will")) return {
    key: "future",
    explanation: "Майбутній час потрібен для планів, прогнозів і рішень. Going to часто показує план, will - рішення або прогноз.",
    usage: ["Коли маємо план.", "Коли вирішуємо зараз.", "Коли говоримо про майбутній факт."],
    formula: "Will + verb. Am / is / are + going to + verb.",
    mistakes: [["I will to call you.", "I will call you."], ["She going to work.", "She is going to work."], ["Do you will come?", "Will you come?"]]
  };
  if (low.includes("perfect")) return {
    key: "perfect",
    explanation: "Present Perfect говорить про досвід або результат зараз. Точний час часто не важливий.",
    usage: ["Коли говоримо про досвід.", "Коли дія вже сталася.", "Коли результат важливий зараз."],
    formula: "Subject + have / has + past participle",
    mistakes: [["I have see it.", "I have seen it."], ["She have finished.", "She has finished."], ["I have seen him yesterday.", "I saw him yesterday."]]
  };
  if (low.includes("conditional")) return {
    key: "conditional",
    explanation: "Conditional показує умову і результат. Це речення з if.",
    usage: ["Коли говоримо: якщо щось станеться.", "Коли уявляємо ситуацію.", "Коли говоримо про результат."],
    formula: "First: If + present, will + verb. Second: If + past, would + verb.",
    mistakes: [["If it will rain, I will stay.", "If it rains, I will stay."], ["If I was rich, I buy a car.", "If I were rich, I would buy a car."], ["I would to go.", "I would go."]]
  };
  if (low.includes("modal") || low.includes("should") || low.includes("must") || low.includes("have to") || low.includes("permission") || low.includes("prohibition")) return {
    key: "modals",
    explanation: "Модальні дієслова допомагають говорити про можливість, пораду, обов'язок або дозвіл. Після них дієслово без to.",
    usage: ["Коли кажемо, що вміємо.", "Коли даємо пораду.", "Коли говоримо про правило."],
    formula: "Subject + can / should / must + verb",
    mistakes: [["She cans swim.", "She can swim."], ["I must to go.", "I must go."], ["Can you to help me?", "Can you help me?"]]
  };
  if (low.includes("passive")) return {
    key: "passive",
    explanation: "Passive Voice потрібен, коли важлива дія або предмет, а не людина, яка це зробила.",
    usage: ["Коли не знаємо виконавця.", "Коли виконавець не важливий.", "Коли говоримо офіційно."],
    formula: "Subject + be + past participle",
    mistakes: [["The letter sent yesterday.", "The letter was sent yesterday."], ["The car is make in Japan.", "The car is made in Japan."], ["English spoken here.", "English is spoken here."]]
  };
  if (low.includes("reported")) return {
    key: "reported",
    explanation: "Reported Speech передає слова іншої людини. Ми не завжди повторюємо точні слова.",
    usage: ["Коли переказуємо розмову.", "Коли кажемо, що хтось сказав.", "Коли пишемо короткий звіт."],
    formula: "Person + said / told + that + sentence",
    mistakes: [["He said me he was tired.", "He told me he was tired."], ["She said: she is busy.", "She said that she was busy."], ["He told that he liked it.", "He said that he liked it."]]
  };
  if (low.includes("gerund") || low.includes("infinitive")) return {
    key: "gerund",
    explanation: "Gerund - це дієслово з -ing. Infinitive - це to + verb. Після різних дієслів потрібна різна форма.",
    usage: ["Після enjoy: enjoy reading.", "Після want: want to go.", "Після like можуть бути обидві форми."],
    formula: "Verb + -ing або verb + to + verb",
    mistakes: [["I enjoy to swim.", "I enjoy swimming."], ["I want going home.", "I want to go home."], ["She decided going.", "She decided to go."]]
  };
  if (low.includes("relative")) return {
    key: "relative",
    explanation: "Relative clauses додають інформацію про людину або предмет. Вони починаються зі слів who, which, that.",
    usage: ["Коли пояснюємо, яка людина.", "Коли пояснюємо, який предмет.", "Коли об'єднуємо два речення."],
    formula: "Noun + who / which / that + verb",
    mistakes: [["The man which works here.", "The man who works here."], ["This is the book who I bought.", "This is the book that I bought."], ["I have a friend he lives in Kyiv.", "I have a friend who lives in Kyiv."]]
  };
  if (low.includes("comparative") || low.includes("superlative") || low.includes("too and enough") || low.includes("so and such")) return {
    key: "compare",
    explanation: "Порівняння допомагає сказати, що одна річ більша, краща або цікавіша за іншу.",
    usage: ["Коли порівнюємо дві речі.", "Коли кажемо про найкращу річ.", "Коли описуємо ступінь якості."],
    formula: "Short adjective + er + than. More + long adjective + than. The most + adjective.",
    mistakes: [["more cheaper", "cheaper"], ["interestinger", "more interesting"], ["the better city", "the best city"]]
  };
  return { key: "general" };
}

function exampleSet(key, title, seed) {
  const sets = {
    greetings: [["Hello, Anna.","Привіт, Анно."],["Good morning.","Доброго ранку."],["How are you?","Як справи?"],["I am fine, thank you.","У мене все добре, дякую."],["Goodbye, see you tomorrow.","До побачення, побачимось завтра."]],
    pronouns: [["I am ready.","Я готовий."],["She is my friend.","Вона моя подруга."],["They live here.","Вони живуть тут."],["We like English.","Ми любимо англійську."],["I can see him.","Я можу бачити його."]],
    be: [["I am a student.","Я студент."],["She is at home.","Вона вдома."],["They are happy.","Вони щасливі."],["I was tired yesterday.","Я був втомлений учора."],["Were you at work?","Ти був на роботі?"]],
    have: [["I have got a phone.","У мене є телефон."],["She has got a sister.","У неї є сестра."],["Have you got a car?","У тебе є машина?"],["We have got time.","У нас є час."],["He has not got a ticket.","У нього немає квитка."]],
    present: [["I work every day.","Я працюю щодня."],["She likes tea.","Вона любить чай."],["Do you live here?","Ти живеш тут?"],["He does not drive.","Він не водить."],["The shop opens at nine.","Магазин відкривається о дев'ятій."]],
    questions: [["What is your name?","Як тебе звати?"],["Who is that man?","Хто той чоловік?"],["Where do you live?","Де ти живеш?"],["Why are you sad?","Чому ти сумний?"],["How much is it?","Скільки це коштує?"]],
    nouns: [["I have two books.","У мене є дві книги."],["There is some water.","Є трохи води."],["There are a few chairs.","Є кілька стільців."],["I need a little time.","Мені потрібно трохи часу."],["Children are in the park.","Діти в парку."]],
    prepositions: [["The bag is on the chair.","Сумка на стільці."],["The cat is under the table.","Кіт під столом."],["Go to the station.","Йди до станції."],["Turn left.","Поверни ліворуч."],["She walks into the room.","Вона заходить у кімнату."]],
    demonstratives: [["This is my bag.","Це моя сумка."],["That is your car.","То твоя машина."],["These books are new.","Ці книги нові."],["Those houses are old.","Ті будинки старі."],["Is this your phone?","Це твій телефон?"]],
    past: [["I visited Kyiv last year.","Я відвідав Київ минулого року."],["She went home.","Вона пішла додому."],["Did you call me?","Ти дзвонив мені?"],["We did not watch TV.","Ми не дивилися телевізор."],["He was at school.","Він був у школі."]],
    future: [["I will call you.","Я зателефоную тобі."],["She is going to study.","Вона збирається вчитися."],["Will you come?","Ти прийдеш?"],["We are meeting at six.","Ми зустрічаємося о шостій."],["It will be cold.","Буде холодно."]],
    perfect: [["I have finished my work.","Я закінчив свою роботу."],["She has been to London.","Вона була в Лондоні."],["Have you ever tried sushi?","Ти коли-небудь пробував суші?"],["They have just arrived.","Вони щойно прибули."],["I have not seen this film.","Я не бачив цей фільм."]],
    conditional: [["If it rains, I will stay home.","Якщо піде дощ, я залишуся вдома."],["If I have time, I will help.","Якщо матиму час, я допоможу."],["If I were rich, I would travel.","Якби я був багатий, я б подорожував."],["What would you do?","Що б ти зробив?"],["If she calls, I will answer.","Якщо вона подзвонить, я відповім."]],
    modals: [["I can drive.","Я вмію водити."],["She can speak English.","Вона може говорити англійською."],["You should rest.","Тобі слід відпочити."],["I must go now.","Я мушу йти зараз."],["Can you help me?","Ти можеш мені допомогти?"]],
    passive: [["The letter was sent yesterday.","Лист було відправлено вчора."],["English is spoken here.","Тут говорять англійською."],["The room is cleaned every day.","Кімнату прибирають щодня."],["The book was written in 2020.","Книгу написали у 2020 році."],["This phone is made in China.","Цей телефон зроблено в Китаї."]],
    reported: [["He said that he was tired.","Він сказав, що втомився."],["She told me that she was busy.","Вона сказала мені, що зайнята."],["They said they liked it.","Вони сказали, що їм це подобається."],["I told him I could help.","Я сказав йому, що можу допомогти."],["She said she lived here.","Вона сказала, що живе тут."]],
    gerund: [["I enjoy reading.","Мені подобається читати."],["She wants to travel.","Вона хоче подорожувати."],["We decided to wait.","Ми вирішили зачекати."],["He avoids driving at night.","Він уникає водіння вночі."],["I like learning English.","Мені подобається вивчати англійську."]],
    relative: [["This is the man who helped me.","Це чоловік, який допоміг мені."],["I have a book that you need.","У мене є книга, яка тобі потрібна."],["The hotel which we booked is nice.","Готель, який ми забронювали, гарний."],["She is the teacher who works here.","Вона вчителька, яка працює тут."],["This is the place that I like.","Це місце, яке мені подобається."]],
    compare: [["This room is bigger.","Ця кімната більша."],["English is easier than German.","Англійська легша за німецьку."],["This film is more interesting.","Цей фільм цікавіший."],["She is the best student.","Вона найкраща студентка."],["It is too expensive.","Це занадто дорого."]],
    general: [["I study English every day.","Я вивчаю англійську щодня."],["She works in an office.","Вона працює в офісі."],["We need two tickets.","Нам потрібні два квитки."],["Can I ask a question?","Можна поставити питання?"],["This lesson is useful.","Цей урок корисний."]]
  };
  const base = sets[key] || sets.general;
  const extra = [`We practise ${title} today.`, `Сьогодні ми тренуємо тему ${title}.`];
  return rotate([...base, extra], seed).slice(0, 6);
}

function vocabSet(key, title, seed) {
  const words = {
    greetings: [["hello","привіт"],["goodbye","до побачення"],["morning","ранок"],["fine","добре"],["see you","побачимось"]],
    questions: [["who","хто"],["what","що"],["where","де"],["why","чому"],["because","тому що"]],
    past: [["yesterday","вчора"],["last","минулий"],["ago","тому"],["went","пішов"],["did","допоміжне did"]],
    future: [["tomorrow","завтра"],["will","буде"],["plan","план"],["soon","скоро"],["going to","збиратися"]],
    travel: [["ticket","квиток"],["hotel","готель"],["airport","аеропорт"],["station","станція"],["map","карта"]],
    work: [["job","робота"],["office","офіс"],["meeting","зустріч"],["email","електронний лист"],["interview","співбесіда"]],
    general: [["subject","підмет"],["verb","дієслово"],["object","додаток"],["sentence","речення"],["question","питання"]]
  };
  let keyName = key;
  const low = title.toLowerCase();
  if (low.includes("travel") || low.includes("airport") || low.includes("hotel")) keyName = "travel";
  if (low.includes("work") || low.includes("job") || low.includes("business") || low.includes("meeting") || low.includes("email")) keyName = "work";
  return rotate(words[keyName] || words.general, seed).slice(0, 5);
}

function cardsFor(title, seed) {
  const topicWord = title.split(/[ (/]+/)[0].toLowerCase().replace(/[^a-z]/g, "") || "english";
  const base = WORD_BANK.slice(seed % 5, seed % 5 + 5);
  return [
    [topicWord, `тема: ${title}`, `We practise ${title} today.`, topicWord],
    ...base
  ].map(([word, translation, example, pronunciation]) => ({ word, translation, example, pronunciation }));
}

function createExercises(level, title, seed) {
  return {
    quiz: makeQuiz(level, title, seed),
    fill: makeFill(level, title, seed),
    translate: makeTranslate(level, title, seed),
    build: makeBuild(level, title, seed)
  };
}

function makeQuiz(level, title, seed) {
  const base = [
    ["Choose the correct sentence.", "I am a student.", ["I am a student.","I are a student.","I be a student.","I is student."]],
    ["Choose the negative form.", "She is not tired.", ["She is not tired.","She not is tired.","She are not tired.","She no tired."]],
    ["Choose the question.", "Do you like tea?", ["Do you like tea?","You do like tea?","Like you tea?","Does you like tea?"]],
    ["Choose the correct word.", "because", ["because","but","or","and"]],
    ["Choose the plural.", "children", ["children","childs","childes","childrens"]],
    ["Choose the correct preposition.", "on", ["on","why","few","hers"]],
    ["Choose the past form.", "visited", ["visited","visiting","visits","visit"]],
    ["Choose the future form.", "will travel", ["will travel","travelled","travels","travelling"]],
    ["Choose the modal sentence.", "You should rest.", ["You should rest.","You rests.","You resting.","You to rest."]],
    ["Choose the comparative.", "more interesting", ["more interesting","interestinger","most interesting","interesting more"]]
  ];
  return Array.from({ length: 15 }, (_, i) => {
    const item = base[(i + seed) % base.length];
    return {
      id: `q${i}`,
      type: "Тест",
      question: `${item[0]} (${title})`,
      answer: item[1],
      options: rotate(item[2], i),
      hint: `Українською: обери граматично правильний варіант для теми "${title}".`
    };
  });
}

function makeFill(level, title, seed) {
  const items = [
    ["I ___ happy today.", "am"],
    ["She ___ got a blue bag.", "has"],
    ["They ___ not at home.", "are"],
    ["___ you like coffee?", "Do"],
    ["We went to London ___ learn English.", "to"],
    ["This book is ___ than that book.", "better"],
    ["I have ___ seen this film.", "never"],
    ["You ___ wear a seat belt.", "must"],
    ["If it rains, I ___ stay home.", "will"],
    ["The email was ___ yesterday.", "sent"]
  ];
  return Array.from({ length: 10 }, (_, i) => {
    const item = items[(i + seed) % items.length];
    return { id: `f${i}`, type: "Вставка", question: `${item[0]} (${title})`, answer: item[1], hint: "Впиши одне слово англійською. Регістр не важливий." };
  });
}

function makeTranslate(level, title, seed) {
  const items = [
    ["Я студент.", "I am a student."],
    ["Вона має брата.", "She has got a brother."],
    ["Ти любиш музику?", "Do you like music?"],
    ["Ми подорожували минулого року.", "We travelled last year."],
    ["Я хотів би каву.", "I would like coffee."],
    ["Вони вже поїли.", "They have already eaten."],
    ["Я збираюся працювати завтра.", "I am going to work tomorrow."],
    ["Ти повинен бути вчасно.", "You must be on time."],
    ["Якщо буде сонячно, ми підемо гуляти.", "If it is sunny, we will walk."],
    ["Це лист, який я написав.", "This is the letter that I wrote."]
  ];
  return Array.from({ length: 10 }, (_, i) => {
    const item = items[(i + seed) % items.length];
    return { id: `t${i}`, type: "Переклад", question: `${item[0]} (${title})`, answer: item[1], hint: "Переклади англійською. Крапка в кінці не обов'язкова." };
  });
}

function makeBuild(level, title, seed) {
  const sentences = [
    "I am learning English",
    "She does not like coffee",
    "Do you work here",
    "We have already booked a hotel",
    "If I had time I would travel"
  ];
  return Array.from({ length: 5 }, (_, i) => {
    const answer = sentences[(i + seed) % sentences.length];
    return { id: `b${i}`, type: "Складання", question: `Склади речення: ${title}`, answer, words: rotate(answer.split(" "), seed + i), hint: "Натискай слова у правильному порядку." };
  });
}

function rotate(arr, n) {
  const copy = [...arr];
  const cut = n % copy.length;
  return copy.slice(cut).concat(copy.slice(0, cut));
}

function normalize(value) {
  return value.toLowerCase().trim().replace(/[?.!]+$/g, "").replace(/\s+/g, " ");
}

function loadProgress() {
  const empty = { answers: {}, lessonStats: {}, streak: 0, lastStudy: "", totalAnswered: 0, totalCorrect: 0 };
  try { return { ...empty, ...JSON.parse(localStorage.getItem("englishTrainerProgress") || "{}") }; }
  catch { return empty; }
}

function saveProgress() {
  localStorage.setItem("englishTrainerProgress", JSON.stringify(state.data));
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function touchStreak() {
  const today = todayKey();
  if (state.data.lastStudy === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  state.data.streak = state.data.lastStudy === yesterday ? state.data.streak + 1 : 1;
  state.data.lastStudy = today;
}

function currentLesson() {
  return ALL[state.level][state.lessonIndex];
}

function answerKey(lesson, section, id) {
  return `${lesson.id}:${section}:${id}`;
}

function record(lesson, section, exercise, correct) {
  const key = answerKey(lesson, section, exercise.id);
  const old = state.data.answers[key];
  if (!old) {
    state.data.totalAnswered++;
    if (correct) state.data.totalCorrect++;
  } else if (old.correct !== correct) {
    state.data.totalCorrect += correct ? 1 : -1;
  }
  state.data.answers[key] = { correct, at: Date.now() };
  touchStreak();
  updateLessonStats(lesson);
  saveProgress();
  renderStats();
  renderLessons();
  renderTop();
}

function updateLessonStats(lesson) {
  const all = Object.values(lesson.exercises).flat();
  const done = all.filter(ex => state.data.answers[answerKey(lesson, findSection(lesson, ex), ex.id)]).length;
  const correct = all.filter(ex => state.data.answers[answerKey(lesson, findSection(lesson, ex), ex.id)]?.correct).length;
  state.data.lessonStats[lesson.id] = { done, correct, total: all.length };
}

function findSection(lesson, ex) {
  return Object.keys(lesson.exercises).find(section => lesson.exercises[section].includes(ex));
}

function lessonPercent(lesson) {
  const stat = state.data.lessonStats[lesson.id];
  return stat ? Math.round((stat.done / stat.total) * 100) : 0;
}

function accuracy() {
  return state.data.totalAnswered ? Math.round((state.data.totalCorrect / state.data.totalAnswered) * 100) : 0;
}

function rating() {
  const acc = accuracy(), answered = state.data.totalAnswered;
  if (answered >= 1000 && acc >= 90) return "Master";
  if (answered >= 500 && acc >= 80) return "Advanced";
  if (answered >= 180 && acc >= 70) return "Confident";
  if (answered >= 40) return "Learner";
  return "Starter";
}

function renderLessons() {
  const box = document.querySelector("#lessonList");
  box.innerHTML = "";
  ALL[state.level].forEach((lesson, index) => {
    const btn = document.createElement("button");
    btn.className = `lesson-item ${index === state.lessonIndex ? "active" : ""}`;
    btn.innerHTML = `<span class="lesson-number">${lesson.number}</span><span class="lesson-name">${lesson.title}</span><span class="mini-percent">${lessonPercent(lesson)}%</span>`;
    btn.addEventListener("click", () => { state.lessonIndex = index; renderAll(); });
    box.appendChild(btn);
  });
}

function renderTop() {
  const lesson = currentLesson();
  document.querySelector("#levelLabel").textContent = `Рівень ${state.level}`;
  document.querySelector("#lessonTitle").textContent = lesson.title;
  document.querySelector("#lessonHeading").textContent = `${lesson.level}.${lesson.number} ${lesson.title}`;
  document.querySelector("#lessonExplanation").textContent = lesson.explanation;
  document.querySelector("#overallAccuracy").textContent = `${accuracy()}%`;
  document.querySelector("#streakDays").textContent = state.data.streak;
  document.querySelector("#ratingLabel").textContent = rating();
  const pct = lessonPercent(lesson);
  const ring = document.querySelector("#lessonRing");
  ring.style.setProperty("--ring", `${pct}%`);
  ring.dataset.text = `${pct}%`;
}

function renderStudyBlock() {
  const guide = currentLesson().guide;
  const block = document.querySelector("#studyBlock");
  const table = guide.table;
  block.innerHTML = `
    <div class="study-head">
      <div>
        <p class="eyebrow">Що сьогодні вивчаємо</p>
        <h3>${guide.title}</h3>
        <p>${guide.explanation}</p>
      </div>
      <button class="start-btn" id="startExercises">Почати вправи</button>
    </div>
    <div class="lesson-table-wrap">
      <table class="lesson-table">
        <tbody>
          <tr><th>Блок</th><th>Зміст</th></tr>
          <tr><td>Тема</td><td>${guide.title}</td></tr>
          <tr><td>Що це означає</td><td>${table.meaning}</td></tr>
          <tr><td>Коли використовуємо</td><td>${table.when}</td></tr>
          <tr><td>Формула</td><td>${table.formula}</td></tr>
          <tr><td>Приклад</td><td>${table.example[0]} - ${table.example[1]} ${audioButton(table.example[0])}</td></tr>
          <tr><td>Помилка</td><td>${table.mistake[0]} ❌ → ${table.mistake[1]} ✅ ${audioButton(table.mistake[1])}</td></tr>
        </tbody>
      </table>
    </div>
    <article class="audio-helper">
      <div>
        <h4>Аудіопомічник</h4>
        <p>Натискай кнопку слухання біля англійських слів або речень. Браузер озвучить їх англійською.</p>
      </div>
      <button class="listen-btn" data-speak="${encodeURIComponent(guide.examples[0][0])}">Слухати приклад</button>
    </article>
    <div class="study-grid">
      <article class="study-card">
        <h4>Коли ми це використовуємо</h4>
        <ul>${guide.usage.map(item => `<li>${item}</li>`).join("")}</ul>
      </article>
      <article class="study-card">
        <h4>Формула / структура речення</h4>
        <div class="formula">${guide.formula}</div>
      </article>
      <article class="study-card">
        <h4>Приклади</h4>
        <ul>${guide.examples.map(pair => `<li><strong>${pair[0]}</strong> ${audioButton(pair[0])}<br>${pair[1]}</li>`).join("")}</ul>
      </article>
      <article class="study-card">
        <h4>Типові помилки</h4>
        <ul class="mistake-list">${guide.mistakes.map(pair => `<li>Неправильно: ${pair[0]}<br>Правильно: <strong>${pair[1]}</strong> ${audioButton(pair[1])}</li>`).join("")}</ul>
      </article>
      <article class="study-card">
        <h4>Міні-словник до теми</h4>
        <ul class="vocab-list">${guide.vocab.map(pair => `<li><strong>${pair[0]}</strong> ${audioButton(pair[0])}<br>${pair[1]}</li>`).join("")}</ul>
      </article>
    </div>
  `;
  block.querySelector("#startExercises").addEventListener("click", () => {
    document.querySelector(".section-tabs").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  block.querySelectorAll("[data-speak]").forEach(btn => btn.addEventListener("click", () => speakText(decodeURIComponent(btn.dataset.speak))));
}

function audioButton(text) {
  return `<button class="listen-btn mini" data-speak="${encodeURIComponent(text)}" title="Прослухати англійською">Слухати</button>`;
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    alert("У цьому браузері озвучення не підтримується.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  const voices = window.speechSynthesis.getVoices();
  const voice = voices.find(v => /en-US/i.test(v.lang)) || voices.find(v => /en-GB/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
  if (voice) utterance.voice = voice;
  utterance.rate = 0.9;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function getSpeechRecognition() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return null;
  const recognition = new Recognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  return recognition;
}

function listenOnce(onResult, onError) {
  const recognition = getSpeechRecognition();
  if (!recognition) {
    onError("Цей браузер не підтримує SpeechRecognition. Спробуй Chrome або Edge.");
    return;
  }
  recognition.onresult = event => onResult(event.results[0][0].transcript);
  recognition.onerror = () => onError("Не вдалося розпізнати голос. Дозволь доступ до мікрофона і спробуй ще раз.");
  recognition.start();
}

function compareSpeech(target, spoken) {
  const targetWords = normalize(target).split(" ").filter(Boolean);
  const spokenWords = normalize(spoken).split(" ").filter(Boolean);
  const matched = targetWords.filter(word => spokenWords.includes(word)).length;
  const score = targetWords.length ? Math.round((matched / targetWords.length) * 100) : 0;
  const missing = targetWords.filter(word => !spokenWords.includes(word)).slice(0, 5);
  return { score, missing };
}

function repeatAfterSpeaker(text, feedbackEl) {
  speakText(text);
  feedbackEl.textContent = "Послухай диктора, потім повтори речення в мікрофон.";
  setTimeout(() => {
    listenOnce(transcript => {
      const result = compareSpeech(text, transcript);
      feedbackEl.className = `feedback ${result.score >= 70 ? "good" : "bad"}`;
      feedbackEl.textContent = `Ти сказав: "${transcript}". Оцінка вимови: ${result.score}/100.${result.missing.length ? " Повтори слова: " + result.missing.join(", ") + "." : " Добре звучить."}`;
    }, message => {
      feedbackEl.className = "feedback bad";
      feedbackEl.textContent = message;
    });
  }, 1400);
}

function renderExercises() {
  const panel = document.querySelector("#exercisePanel");
  const template = document.querySelector("#exerciseTemplate");
  const lesson = currentLesson();
  panel.innerHTML = "";
  lesson.exercises[state.section].forEach((exercise, index) => {
    const node = template.content.cloneNode(true);
    node.querySelector(".exercise-index").textContent = `${index + 1}/${lesson.exercises[state.section].length}`;
    node.querySelector(".exercise-type").textContent = exercise.type;
    const questionTitle = node.querySelector(".exercise-question");
    questionTitle.textContent = exercise.question;
    questionTitle.appendChild(makeListenButton(exerciseQuestionAudioText(exercise)));
    const body = node.querySelector(".exercise-body");
    body.appendChild(renderExerciseBody(lesson, exercise));
    body.appendChild(makeRepeatButton(exerciseQuestionAudioText(exercise)));
    const feedback = node.querySelector(".feedback");
    const saved = state.data.answers[answerKey(lesson, state.section, exercise.id)];
    if (saved) {
      feedback.textContent = saved.correct ? "Правильно. Гарна робота." : `Потрібно повторити. Правильна відповідь: ${exercise.answer}`;
      feedback.className = `feedback ${saved.correct ? "good" : "bad"}`;
    } else {
      feedback.textContent = exercise.hint;
    }
    panel.appendChild(node);
  });
}

function exerciseQuestionAudioText(exercise, section = state.section) {
  if (section === "translate") return exercise.answer;
  if (section === "fill") return exercise.question.replace("___", exercise.answer).replace(/\(.+\)$/, "").trim();
  return exercise.question.replace(/\(.+\)$/, "").trim();
}

function makeListenButton(text, label = "🔊 Слухати питання") {
  const btn = document.createElement("button");
  btn.className = "listen-btn mini";
  btn.type = "button";
  btn.textContent = label;
  btn.addEventListener("click", event => {
    event.stopPropagation();
    speakText(text);
  });
  return btn;
}

function makeRepeatButton(text) {
  const btn = document.createElement("button");
  btn.className = "repeat-btn";
  btn.type = "button";
  btn.textContent = "🎤 Повторити за диктором";
  btn.addEventListener("click", () => {
    const holder = btn.closest(".exercise-card") || btn.closest(".mini-question") || btn.closest(".flashcard");
    repeatAfterSpeaker(text, holder.querySelector(".feedback") || addCardNote(holder));
  });
  return btn;
}

function renderExerciseBody(lesson, exercise) {
  if (state.section === "quiz") {
    const wrap = document.createElement("div");
    wrap.className = "options";
    exercise.options.forEach(option => {
      const row = document.createElement("div");
      row.className = "option-audio-row";
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = option;
      btn.addEventListener("click", () => {
        const correct = normalize(option) === normalize(exercise.answer);
        markFeedback(btn.closest(".exercise-card"), correct, exercise.answer);
        btn.classList.add(correct ? "correct" : "wrong");
        record(lesson, state.section, exercise, correct);
      });
      row.append(btn, makeListenButton(option, "🔊"));
      wrap.appendChild(row);
    });
    return wrap;
  }
  if (state.section === "build") return renderBuild(lesson, exercise);
  const row = document.createElement("div");
  row.className = "answer-row";
  const input = document.createElement("input");
  input.className = "answer-input";
  input.placeholder = "Введи відповідь";
  const btn = document.createElement("button");
  btn.className = "check-btn";
  btn.textContent = "Перевірити";
  btn.addEventListener("click", () => {
    const correct = normalize(input.value) === normalize(exercise.answer);
    markFeedback(btn.closest(".exercise-card"), correct, exercise.answer);
    btn.classList.toggle("correct", correct);
    btn.classList.toggle("wrong", !correct);
    record(lesson, state.section, exercise, correct);
  });
  input.addEventListener("keydown", event => { if (event.key === "Enter") btn.click(); });
  row.append(input, btn);
  return row;
}

function renderBuild(lesson, exercise) {
  const wrap = document.createElement("div");
  const answer = document.createElement("div");
  answer.className = "build-answer";
  const words = document.createElement("div");
  words.className = "answer-row";
  let chosen = [];
  exercise.words.forEach(word => {
    const row = document.createElement("div");
    row.className = "option-audio-row word-row";
    const chip = document.createElement("button");
    chip.className = "word-chip";
    chip.textContent = word;
    chip.addEventListener("click", () => {
      chosen.push(word);
      chip.disabled = true;
      answer.textContent = chosen.join(" ");
    });
    row.append(chip, makeListenButton(word, "🔊"));
    words.appendChild(row);
  });
  const check = document.createElement("button");
  check.className = "check-btn";
  check.textContent = "Перевірити";
  check.addEventListener("click", () => {
    const correct = normalize(chosen.join(" ")) === normalize(exercise.answer);
    markFeedback(check.closest(".exercise-card"), correct, exercise.answer);
    record(lesson, state.section, exercise, correct);
  });
  const reset = document.createElement("button");
  reset.className = "reset-btn";
  reset.textContent = "Скинути";
  reset.addEventListener("click", () => { chosen = []; answer.textContent = ""; [...words.children].forEach(b => b.disabled = false); });
  wrap.append(words, answer, check, reset);
  return wrap;
}

function markFeedback(card, correct, answer) {
  const feedback = card.querySelector(".feedback");
  feedback.textContent = correct ? "Правильно. Відповідь збережено." : `Неправильно. Правильна відповідь: ${answer}`;
  feedback.className = `feedback ${correct ? "good" : "bad"}`;
}

function renderCards() {
  const grid = document.querySelector("#flashcardsGrid");
  const cards = currentLesson().cards;
  grid.innerHTML = cards.map(card => `<article class="flashcard" data-card-word="${encodeURIComponent(card.word)}"><strong>${card.word} ${audioButton(card.word)}</strong><span class="translation">${card.translation}</span><p>${card.example} ${audioButton(card.example)}</p><span class="pronunciation">${card.pronunciation}</span><button class="repeat-btn card-repeat" data-repeat="${encodeURIComponent(card.word)}">🎤 Повторити за диктором</button></article>`).join("");
  grid.querySelectorAll("[data-speak]").forEach(btn => btn.addEventListener("click", event => {
    event.stopPropagation();
    speakText(decodeURIComponent(btn.dataset.speak));
  }));
  grid.querySelectorAll("[data-repeat]").forEach(btn => btn.addEventListener("click", event => {
    event.stopPropagation();
    repeatAfterSpeaker(decodeURIComponent(btn.dataset.repeat), btn.closest(".flashcard").querySelector(".card-note") || addCardNote(btn.closest(".flashcard")));
  }));
  grid.querySelectorAll(".flashcard").forEach(card => card.addEventListener("click", event => {
    if (event.target.closest("button")) return;
    card.classList.add("opened");
    speakText(decodeURIComponent(card.dataset.cardWord));
  }));
  if (state.view === "flashcards" && cards[0]) setTimeout(() => speakText(cards[0].word), 250);
}

function addCardNote(card) {
  const note = document.createElement("p");
  note.className = "feedback card-note";
  note.textContent = "Повтори слово після диктора.";
  card.appendChild(note);
  return note;
}

function currentSpeakingItem() {
  const scenario = SPEAKING_SCENARIOS[state.speakingScenario];
  return { scenario, item: scenario.questions[state.speakingQuestion] };
}

function renderSpeaking() {
  const grid = document.querySelector("#scenarioGrid");
  const { scenario, item } = currentSpeakingItem();
  grid.innerHTML = SPEAKING_SCENARIOS.map((s, index) => `<button class="scenario-btn ${index === state.speakingScenario ? "active" : ""}" data-scenario="${index}">${s.title}</button>`).join("");
  grid.querySelectorAll(".scenario-btn").forEach(btn => btn.addEventListener("click", () => {
    state.speakingScenario = Number(btn.dataset.scenario);
    state.speakingQuestion = 0;
    lastSpokenQuestionKey = "";
    renderSpeaking();
  }));
  document.querySelector("#scenarioLabel").textContent = scenario.title;
  document.querySelector("#botQuestion").textContent = item.q;
  document.querySelector("#recognizedText").textContent = "Натисни кнопку мікрофона і скажи відповідь англійською.";
  document.querySelector("#speakingScore").textContent = "0";
  document.querySelector("#speakingFeedback").className = "feedback";
  document.querySelector("#speakingFeedback").textContent = "Бот поставить питання і допоможе виправити відповідь.";
  if (state.view === "speaking") {
    const key = `${state.speakingScenario}:${state.speakingQuestion}`;
    if (lastSpokenQuestionKey !== key) {
      lastSpokenQuestionKey = key;
      setTimeout(() => speakText(item.q), 250);
    }
  }
}

function evaluateSpeakingAnswer(spoken, item) {
  const clean = normalize(spoken);
  const expected = item.expected;
  const hits = expected.filter(word => clean.includes(word)).length;
  const wordCount = clean.split(" ").filter(Boolean).length;
  const hasSubject = /\b(i|my|we|it|he|she|they)\b/.test(clean);
  const hasVerb = /\b(am|is|are|work|study|live|like|want|have|need|speak|worked|went|will|can)\b/.test(clean);
  let score = Math.min(100, Math.round((hits / expected.length) * 70 + Math.min(wordCount, 10) * 2 + (hasSubject ? 5 : 0) + (hasVerb ? 5 : 0)));
  if (!clean) score = 1;
  const missing = expected.filter(word => !clean.includes(word)).slice(0, 3);
  const advice = [];
  if (missing.length) advice.push(`Додай ключові слова або ідеї: ${missing.join(", ")}.`);
  if (!hasSubject) advice.push("Спробуй почати з I, My, We або It.");
  if (!hasVerb) advice.push("Додай дієслово: am, work, live, like, have, can.");
  if (wordCount < 4) advice.push("Відповідь дуже коротка. Скажи повне речення.");
  if (!advice.length) advice.push("Добре. Відповідь звучить зрозуміло.");
  return { score: Math.max(1, score), advice };
}

function startSpeakingMic() {
  const { item } = currentSpeakingItem();
  const recognized = document.querySelector("#recognizedText");
  const scoreBox = document.querySelector("#speakingScore");
  const feedback = document.querySelector("#speakingFeedback");
  recognized.textContent = "Слухаю...";
  listenOnce(transcript => {
    const result = evaluateSpeakingAnswer(transcript, item);
    recognized.textContent = transcript;
    scoreBox.textContent = result.score;
    feedback.className = `feedback ${result.score >= 70 ? "good" : "bad"}`;
    feedback.textContent = `${result.advice.join(" ")} Підказка: ${item.tip}`;
  }, message => {
    recognized.textContent = "Голос не розпізнано.";
    scoreBox.textContent = "0";
    feedback.className = "feedback bad";
    feedback.textContent = message;
  });
}

function nextSpeakingQuestion() {
  const scenario = SPEAKING_SCENARIOS[state.speakingScenario];
  state.speakingQuestion = (state.speakingQuestion + 1) % scenario.questions.length;
  lastSpokenQuestionKey = "";
  renderSpeaking();
}

function expandedExamples(guide) {
  const base = guide.examples;
  return Array.from({ length: 10 }, (_, i) => base[i % base.length]);
}

function expandedVocab(lesson) {
  const fromGuide = lesson.guide.vocab.map(([word, translation]) => ({
    word,
    translation,
    example: `I use "${word}" in English.`
  }));
  const fromCards = lesson.cards.map(card => ({
    word: card.word,
    translation: card.translation,
    example: card.example
  }));
  const all = [...fromGuide, ...fromCards];
  const unique = [];
  all.forEach(item => {
    if (!unique.some(x => x.word === item.word)) unique.push(item);
  });
  while (unique.length < 10) unique.push({
    word: `lesson ${unique.length + 1}`,
    translation: `слово теми ${lesson.title}`,
    example: `This word is useful for ${lesson.title}.`
  });
  return unique.slice(0, 12);
}

function miniTestForLesson(lesson) {
  const guide = lesson.guide;
  return [
    { id: "m1", question: `Що означає тема "${lesson.title}"?`, answer: guide.table.meaning, options: [guide.table.meaning, "Тільки минулий час", "Тільки числа", "Тільки кольори"], explain: "Це короткий сенс теми простими словами." },
    { id: "m2", question: "Яка формула підходить до теми?", answer: guide.formula, options: [guide.formula, "Word + word + word", "Yesterday + verb + tomorrow", "Only noun + noun"], explain: "Формула показує порядок слів у реченні." },
    { id: "m3", question: "Обери правильний приклад.", answer: guide.examples[0][0], options: [guide.examples[0][0], guide.mistakes[0][0], "I English can to.", "She cans work."], explain: "Правильний приклад має нормальний порядок слів." },
    { id: "m4", question: "Яка типова помилка?", answer: guide.mistakes[0][0], options: [guide.mistakes[0][0], guide.mistakes[0][1], guide.examples[1][0], guide.examples[2][0]], explain: "Це речення показує, чого треба уникати." },
    { id: "m5", question: "Яке слово є у міні-словнику?", answer: guide.vocab[0][0], options: [guide.vocab[0][0], "zzzz", "qwerty", "unknownword"], explain: "Міні-словник дає слова саме для цього уроку." }
  ];
}

function lessonModeKey(lesson, section, id) {
  return `${lesson.id}:lessonMode:${section}:${id}`;
}

function recordLessonMode(lesson, section, exercise, correct) {
  const key = lessonModeKey(lesson, section, exercise.id);
  state.data.answers[key] = { correct, at: Date.now() };
  touchStreak();
  saveProgress();
  renderLessonModeResult();
}

function lessonModeStats(lesson) {
  const mini = miniTestForLesson(lesson);
  const main = Object.values(lesson.exercises).flat();
  const all = [
    ...mini.map(ex => ["mini", ex]),
    ...Object.entries(lesson.exercises).flatMap(([section, exercises]) => exercises.map(ex => [section, ex]))
  ];
  const done = all.filter(([section, ex]) => state.data.answers[lessonModeKey(lesson, section, ex.id)]).length;
  const correct = all.filter(([section, ex]) => state.data.answers[lessonModeKey(lesson, section, ex.id)]?.correct).length;
  return { done, correct, total: mini.length + main.length, percent: Math.round((correct / (mini.length + main.length)) * 100) };
}

function renderLessonMode() {
  const lesson = currentLesson();
  const guide = lesson.guide;
  const panel = document.querySelector("#lessonModePanel");
  const stats = lessonModeStats(lesson);
  const examples = expandedExamples(guide);
  const vocab = expandedVocab(lesson);
  panel.innerHTML = `
    <div class="lesson-mode-top">
      <div>
        <p class="eyebrow">Режим уроку</p>
        <h3>${lesson.level}.${lesson.number} ${lesson.title}</h3>
      </div>
      <div class="mode-progress">
        <span>${stats.done}/${stats.total}</span>
        <div class="bar"><span style="--value:${Math.round((stats.done / stats.total) * 100)}%"></span></div>
      </div>
    </div>

    <article class="mode-card intro-card">
      <h4>🎯 1. Що сьогодні вивчаємо</h4>
      <p><strong>${guide.title}</strong></p>
      <p>${guide.explanation}</p>
      <p><strong>Навіщо в житті:</strong> ${guide.usage.join(" ")}</p>
    </article>

    <article class="mode-card">
      <h4>📘 2. Теорія</h4>
      <div class="theory-grid">
        <div><strong>Правило</strong><p>${guide.explanation}</p></div>
        <div><strong>Формула</strong><p class="formula">${guide.formula}</p></div>
        <div><strong>Позитивна форма</strong><p>${guide.examples[0][0]}</p></div>
        <div><strong>Негативна форма</strong><p>${guide.mistakes[0][1].includes("not") ? guide.mistakes[0][1] : "Subject + not / don't / doesn't + verb"}</p></div>
        <div><strong>Питальна форма</strong><p>${guide.examples.find(x => x[0].includes("?"))?.[0] || "Auxiliary verb + subject + verb?"}</p></div>
        <div><strong>Типові помилки</strong><ul>${guide.mistakes.map(pair => `<li>${pair[0]} → <strong>${pair[1]}</strong></li>`).join("")}</ul></div>
      </div>
    </article>

    <article class="mode-card">
      <h4>🔊 3. Приклади з аудіо</h4>
      <div class="example-list">${examples.map(pair => `<div class="audio-line"><span><strong>${pair[0]}</strong><br>${pair[1]}</span>${audioButton(pair[0])}</div>`).join("")}</div>
    </article>

    <article class="mode-card">
      <h4>🧩 4. Міні-словник</h4>
      <div class="mode-vocab">${vocab.map(item => `<div><strong>${item.word}</strong> - ${item.translation}<p>${item.example}</p>${audioButton(item.word)}</div>`).join("")}</div>
    </article>

    <article class="mode-card">
      <h4>✅ 5. Міні-тест</h4>
      <div class="mini-test-list" id="miniTestList"></div>
    </article>

    <article class="mode-card">
      <h4>📝 6. Основний тест</h4>
      <div class="mode-main-test" id="modeMainTest"></div>
    </article>

    <article class="mode-card result-card" id="lessonModeResult"></article>
  `;
  panel.querySelectorAll("[data-speak]").forEach(btn => btn.addEventListener("click", event => {
    event.stopPropagation();
    speakText(decodeURIComponent(btn.dataset.speak));
  }));
  renderMiniTest(lesson);
  renderModeMainTest(lesson);
  renderLessonModeResult();
}

function renderMiniTest(lesson) {
  const list = document.querySelector("#miniTestList");
  list.innerHTML = "";
  miniTestForLesson(lesson).forEach((exercise, index) => {
    const card = document.createElement("div");
    card.className = "mini-question";
    card.innerHTML = `<strong>${index + 1}. ${exercise.question}</strong><p class="feedback">${exercise.explain}</p>`;
    const options = document.createElement("div");
    options.className = "options";
    rotate(exercise.options, index).forEach(option => {
      const row = document.createElement("div");
      row.className = "option-audio-row";
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = option;
      btn.addEventListener("click", () => {
        const correct = normalize(option) === normalize(exercise.answer);
        card.querySelector(".feedback").textContent = correct ? "Правильно. Можна йти далі." : `Неправильно. Правильно: ${exercise.answer}. ${exercise.explain}`;
        card.querySelector(".feedback").className = `feedback ${correct ? "good" : "bad"}`;
        recordLessonMode(lesson, "mini", exercise, correct);
      });
      row.append(btn, makeListenButton(option, "🔊"));
      options.appendChild(row);
    });
    card.appendChild(options);
    list.appendChild(card);
  });
}

function renderModeMainTest(lesson) {
  const box = document.querySelector("#modeMainTest");
  box.innerHTML = "";
  Object.entries(lesson.exercises).forEach(([section, exercises]) => {
    const group = document.createElement("section");
    group.className = "mode-test-group";
    group.innerHTML = `<h5>${sectionTitle(section)}</h5>`;
    exercises.forEach((exercise, index) => group.appendChild(renderModeExerciseCard(lesson, section, exercise, index)));
    box.appendChild(group);
  });
}

function sectionTitle(section) {
  return { quiz: "15 тестів", fill: "10 вставок слова", translate: "10 перекладів", build: "5 речень" }[section] || section;
}

function renderModeExerciseCard(lesson, section, exercise, index) {
  const card = document.createElement("div");
  card.className = "mini-question";
  card.innerHTML = `<strong>${index + 1}. ${exercise.question}</strong><p class="feedback">${exercise.hint}</p>`;
  card.querySelector("strong").appendChild(makeListenButton(exerciseQuestionAudioText(exercise, section)));
  if (section === "quiz") {
    const options = document.createElement("div");
    options.className = "options";
    exercise.options.forEach(option => {
      const row = document.createElement("div");
      row.className = "option-audio-row";
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = option;
      btn.addEventListener("click", () => checkModeAnswer(card, lesson, section, exercise, option));
      row.append(btn, makeListenButton(option, "🔊"));
      options.appendChild(row);
    });
    card.appendChild(options);
  } else if (section === "build") {
    const answer = document.createElement("div");
    answer.className = "build-answer";
    const words = document.createElement("div");
    words.className = "answer-row";
    let chosen = [];
    exercise.words.forEach(word => {
      const row = document.createElement("div");
      row.className = "option-audio-row word-row";
      const chip = document.createElement("button");
      chip.className = "word-chip";
      chip.textContent = word;
      chip.addEventListener("click", () => {
        chosen.push(word);
        chip.disabled = true;
        answer.textContent = chosen.join(" ");
      });
      row.append(chip, makeListenButton(word, "🔊"));
      words.appendChild(row);
    });
    const check = document.createElement("button");
    check.className = "check-btn";
    check.textContent = "Перевірити";
    check.addEventListener("click", () => checkModeAnswer(card, lesson, section, exercise, chosen.join(" ")));
    card.append(words, answer, check, makeRepeatButton(exercise.answer));
  } else {
    const row = document.createElement("div");
    row.className = "answer-row";
    const input = document.createElement("input");
    input.className = "answer-input";
    input.placeholder = "Введи відповідь";
    const check = document.createElement("button");
    check.className = "check-btn";
    check.textContent = "Перевірити";
    check.addEventListener("click", () => checkModeAnswer(card, lesson, section, exercise, input.value));
    input.addEventListener("keydown", event => { if (event.key === "Enter") check.click(); });
    row.append(input, check, makeRepeatButton(exerciseQuestionAudioText(exercise, section)));
    card.appendChild(row);
  }
  return card;
}

function checkModeAnswer(card, lesson, section, exercise, value) {
  const correct = normalize(value) === normalize(exercise.answer);
  const feedback = card.querySelector(".feedback");
  feedback.textContent = correct ? "Правильно. Відповідь зараховано." : `Неправильно. Правильна відповідь: ${exercise.answer}`;
  feedback.className = `feedback ${correct ? "good" : "bad"}`;
  recordLessonMode(lesson, section, exercise, correct);
}

function renderLessonModeResult() {
  const lesson = currentLesson();
  const box = document.querySelector("#lessonModeResult");
  if (!box) return;
  const stats = lessonModeStats(lesson);
  const repeat = stats.percent >= 80 ? "Можна переходити далі. Для закріплення повтори словник і приклади." : "Повтори теорію, типові помилки і міні-словник перед наступною спробою.";
  box.innerHTML = `
    <h4>🏁 7. Результат уроку</h4>
    <div class="result-grid">
      <div><span>${stats.correct}/${stats.total}</span><p>правильних відповідей</p></div>
      <div><span>${stats.percent}%</span><p>результат</p></div>
    </div>
    <p><strong>Що повторити:</strong> ${repeat}</p>
    <div class="answer-row">
      <button class="reset-btn" id="retryLessonMode">Пройти ще раз</button>
      <button class="primary-btn" id="nextLessonMode">Наступний урок</button>
    </div>
  `;
  box.querySelector("#retryLessonMode").addEventListener("click", () => {
    Object.keys(state.data.answers).forEach(key => {
      if (key.startsWith(`${lesson.id}:lessonMode:`)) delete state.data.answers[key];
    });
    saveProgress();
    renderLessonMode();
  });
  box.querySelector("#nextLessonMode").addEventListener("click", () => {
    state.lessonIndex = (state.lessonIndex + 1) % ALL[state.level].length;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function renderStats() {
  const totalLessons = [...ALL.A1, ...ALL.A2];
  const completed = totalLessons.filter(lesson => lessonPercent(lesson) === 100).length;
  document.querySelector("#statCompleted").textContent = completed;
  document.querySelector("#statAnswered").textContent = state.data.totalAnswered;
  document.querySelector("#statCorrect").textContent = state.data.totalCorrect;
  document.querySelector("#statStreak").textContent = state.data.streak;
  const achievements = [
    ["Перший крок", state.data.totalAnswered >= 1, "Перша перевірена відповідь"],
    ["Серія 3", state.data.streak >= 3, "Три дні навчання поспіль"],
    ["A1 дослідник", ALL.A1.some(l => lessonPercent(l) === 100), "Одна завершена тема A1"],
    ["A2 дослідник", ALL.A2.some(l => lessonPercent(l) === 100), "Одна завершена тема A2"],
    ["Точність 80%", accuracy() >= 80 && state.data.totalAnswered >= 20, "Стабільно правильні відповіді"],
    ["100 відповідей", state.data.totalAnswered >= 100, "Серйозна практика"]
  ];
  document.querySelector("#achievements").innerHTML = achievements.map(a => `<article class="achievement ${a[1] ? "unlocked" : ""}"><strong>${a[0]}</strong><span>${a[2]}</span></article>`).join("");
  document.querySelector("#topicProgress").innerHTML = totalLessons.map(lesson => {
    const pct = lessonPercent(lesson);
    return `<article class="topic-row"><div><strong>${lesson.level}.${lesson.number} ${lesson.title}</strong><div class="bar"><span style="--value:${pct}%"></span></div></div><span>${pct}%</span></article>`;
  }).join("");
}

function renderView() {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelector(`#${state.view}View`).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === state.view));
}

function renderAll() {
  document.querySelectorAll(".level-btn").forEach(b => b.classList.toggle("active", b.dataset.level === state.level));
  document.querySelectorAll(".section-btn").forEach(b => b.classList.toggle("active", b.dataset.section === state.section));
  renderView();
  renderTop();
  renderStudyBlock();
  renderLessons();
  renderExercises();
  renderLessonMode();
  renderCards();
  renderSpeaking();
  renderStats();
}

document.querySelectorAll(".level-btn").forEach(btn => btn.addEventListener("click", () => {
  state.level = btn.dataset.level;
  state.lessonIndex = 0;
  renderAll();
}));

document.querySelectorAll(".section-btn").forEach(btn => btn.addEventListener("click", () => {
  state.section = btn.dataset.section;
  renderAll();
}));

document.querySelectorAll(".nav-btn").forEach(btn => btn.addEventListener("click", () => {
  state.view = btn.dataset.view;
  renderAll();
}));

document.querySelector("#shuffleCards").addEventListener("click", () => {
  currentLesson().cards.sort(() => Math.random() - 0.5);
  renderCards();
});

document.querySelector("#speakQuestionBtn").addEventListener("click", () => speakText(currentSpeakingItem().item.q));
document.querySelector("#repeatAfterBotBtn").addEventListener("click", () => repeatAfterSpeaker(currentSpeakingItem().item.q, document.querySelector("#speakingFeedback")));
document.querySelector("#startMicBtn").addEventListener("click", startSpeakingMic);
document.querySelector("#nextSpeakingQuestion").addEventListener("click", nextSpeakingQuestion);

renderAll();
