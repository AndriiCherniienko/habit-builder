export type ListingBlock = {
  id: string;
  label: string;
  max: number;
  text: string;
};

const playFullUk = [
  "HabitBuilder — трекер звичок для телефону: відмітити день, порахувати повтори, засікти час або пройти чек-лист.",
  "",
  "Що є в додатку",
  "• Серія днів і заморозка, якщо день пропущено.",
  "• Старт звички з обраного дня, наприклад з понеділка.",
  "• Період звички: 21 або 30 днів.",
  "• Готові набори на екрані нової звички: ранок, рух, фокус і вечір. Разом у них є кількість, час, просте виконання і чек-лист.",
  "• Календар і короткі звіти за тиждень, місяць і рік.",
  "• Кімната фокусу з таймером і звуком.",
  "• Щоденник: нотатки з тегами.",
  "• Разові справи на свій день. Їх можна змінити. У відсоток звичок вони не входять.",
  "• Віджет на домашній екран.",
  "• Нагадування в заданий час. Сповіщення можна відкласти на 10 хвилин.",
  "",
  "Де лежать дані",
  "Звички зберігаються на телефоні. Вхід через Google не обов’язковий. Після входу автозбереження вже увімкнене: зміна за кілька секунд сама йде в хмару, а копія лишається на телефоні. Якщо телефон і хмара різні, додаток питає, яку залишити. Файл копії можна зберегти і без акаунта.",
  "",
  "Без реклами",
  "Дані не продаються і не передаються рекламним мережам.",
  "",
  "Акаунт",
  "Видалити акаунт HabitBuilder можна в додатку: Я → картка з іменем → Видалити акаунт. Акаунт Google при цьому лишається.",
  "",
  "Мови: українська, англійська, польська, іспанська, французька, німецька, португальська.",
].join("\n");

const playFullEn = [
  "HabitBuilder is a habit tracker for your phone: check a day, count repeats, time a session, or walk through a checklist.",
  "",
  "What is in the app",
  "• A day streak and a freeze when you miss a day.",
  "• A habit can start on a later day, such as Monday.",
  "• A habit period of 21 or 30 days.",
  "• Ready sets on the new-habit screen: morning, movement, focus, and evening. Together they cover a count, a timer, a simple check, and a checklist.",
  "• A calendar and short reports for the week, month, and year.",
  "• A focus room with a timer and sound.",
  "• A journal: notes with tags.",
  "• One-off tasks for a single day. You can edit them. They do not count toward the habit score.",
  "• A home-screen widget.",
  "• Reminders at a set time. A notification can be snoozed for 10 minutes.",
  "",
  "Where the data lives",
  "Habits stay on the phone. Google sign-in is optional. After you sign in, autosave is already on: a change reaches the cloud in a few seconds, and a copy stays on the phone. If the phone and the cloud differ, the app asks which copy to keep. You can also save a backup file without an account.",
  "",
  "No ads",
  "Data is not sold and is not shared with advertising networks.",
  "",
  "Account",
  "You can delete the HabitBuilder account in the app: Me → the name card → Delete account. Your Google account stays.",
  "",
  "Languages: Ukrainian, English, Polish, Spanish, French, German, and Portuguese.",
].join("\n");

export const playBlocks: ListingBlock[] = [
  { id: "play-title-uk", label: "Name, Ukrainian, up to 30", max: 30, text: "HabitBuilder: Трекер звичок" },
  { id: "play-title-en", label: "Name, English, up to 30", max: 30, text: "HabitBuilder: Habit Tracker" },
  {
    id: "play-short-uk",
    label: "Short description, Ukrainian, up to 80",
    max: 80,
    text: "Трекер звичок: серія, нагадування, фокус, нотатки. Дані на телефоні.",
  },
  {
    id: "play-short-en",
    label: "Short description, English, 80",
    max: 80,
    text: "Habit tracker: streaks, reminders, focus, notes. Data stays on your phone.",
  },
  { id: "play-full-uk", label: "Full description, Ukrainian, up to 4000", max: 4000, text: playFullUk },
  { id: "play-full-en", label: "Full description, English, 4000", max: 4000, text: playFullEn },
];

export const appleBlocks: ListingBlock[] = [
  { id: "apple-name-uk", label: "Name, Ukrainian, up to 30", max: 30, text: "HabitBuilder: Трекер звичок" },
  { id: "apple-name-en", label: "Name, English, up to 30", max: 30, text: "HabitBuilder: Habit Tracker" },
  { id: "apple-sub-uk", label: "Subtitle, Ukrainian, up to 30", max: 30, text: "Серія, фокус, нагадування" },
  { id: "apple-sub-en", label: "Subtitle, English, 30", max: 30, text: "Streaks, focus, reminders" },
  {
    id: "apple-promo-uk",
    label: "Promotional text, Ukrainian, up to 170. Not used for search",
    max: 170,
    text: "Трекер звичок на телефоні: серія, фокус і нагадування. Після входу зміни самі йдуть у хмару.",
  },
  {
    id: "apple-promo-en",
    label: "Promotional text, English, 170. Not used for search",
    max: 170,
    text: "A habit tracker on your phone: streaks, focus, and reminders. After sign-in, edits save themselves.",
  },
  {
    id: "apple-keywords-uk",
    label: "Keywords, Ukrainian, up to 100, no spaces. Do not repeat the name or subtitle",
    max: 100,
    text: "нотатки,календар,щоденник,чеклист,віджет,таймер,рутина,план,ціль,вода,заморозка,понеділок,звичка",
  },
  {
    id: "apple-keywords-en",
    label: "Keywords, English, up to 100, no spaces. Do not repeat the name or subtitle",
    max: 100,
    text: "journal,notes,routine,calendar,checklist,widget,pomodoro,goal,timer,planner,todo,water,daily,habit",
  },
  {
    id: "apple-new-uk",
    label: "What’s New, Ukrainian",
    max: 4000,
    text: "Автозбереження після входу через Google. Старт звички з обраного дня. Готові набори з різними типами звичок. Щоденник із тегами.",
  },
  {
    id: "apple-new-en",
    label: "What’s New, English",
    max: 4000,
    text: "Autosave after Google sign-in. A habit can start on a chosen day. Ready sets mix different habit types. A journal with tags.",
  },
];
