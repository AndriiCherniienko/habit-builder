# Відповіді Play Console для HabitBuilder

Що вписувати, коли в Google Play створюється додаток і заповнюється App content. Відповіді збігаються з застосунком `com.habitbuilder.app` версії `1.0.0` (42), політикою, підтримкою і сторінкою видалення.

Адреси:

- сайт — `https://foliotap-habitbuilder.netlify.app/`
- політика — `https://foliotap-habitbuilder.netlify.app/privacy/`
- умови — `https://foliotap-habitbuilder.netlify.app/terms/`
- підтримка — `https://foliotap-habitbuilder.netlify.app/support/`
- видалення акаунта — `https://foliotap-habitbuilder.netlify.app/delete-account/`
- пошта — `foliotaplabs@gmail.com`
- видавець у політиці — FolioTap Labs

Завантаження безкоштовне. Преміум продається всередині через Google Play: підписка на місяць і на рік. Реклами немає.

Зараз кнопка оплати лише вмикає прапорець на телефоні і показує картку, Apple Pay і Google Pay. У збірці для Play цього бути не може. Оплата має йти лише через Google Play Billing, ціну показує магазин, покупка відновлюється. Товари в консолі створюй до завантаження цієї збірки.

Екран настрою в меню не відкривається. У Data safety і в декларації Health його немає. Екран фінансів відкривається з Me, тож суми, які людина сама вписала, у Data safety є.

## 1. Створення додатка

| Поле | Відповідь |
| --- | --- |
| App name | HabitBuilder |
| Default language | English (United States) |
| App or game | App |
| Free or paid | Free. Платять не за встановлення, а за преміум усередині. |
| Declarations | Познач, що додаток відповідає політикам Play і експортним правилам США. Це підтвердження, не опис функцій. |

Українську картку додай окремим перекладом у Store listing. Англійська лишається основною, бо політика, підтримка і видалення акаунта англійською.

## 2. Store settings → Contact details

| Поле | Відповідь |
| --- | --- |
| Email | `foliotaplabs@gmail.com` |
| Phone | порожньо |
| Website | `https://foliotap-habitbuilder.netlify.app/` |

## 3. Store listing

Категорія: **Health & Fitness**. Це категорія магазину для трекера звичок. Медичним додатком HabitBuilder не є, Health Connect не читає.

Графіка вже лежить у `public/screenshots`: іконка `icon-512.png` (512×512), feature graphic `feature-graphic.png` (1024×500), телефонні скріни `android-phone/` англійською і `android-phone-uk/` українською, 1080×1920, порядок Today → Habit → New habit → Focus → Calendar → Stats → Journal → Me.

### English (United States), основна картка

**App name**

```
HabitBuilder: Habit Tracker
```

**Short description**

```
Habit tracker: streaks, reminders, focus, notes. Data stays on your phone.
```

**Full description**

```
HabitBuilder is a habit tracker for your phone: check a day, count repeats, time a session, or walk through a checklist.

What is in the app
• A day streak and a freeze when you miss a day.
• A habit can start on a later day, such as Monday.
• A habit period of 21 or 30 days.
• Ready sets on the new-habit screen: morning, movement, focus, and evening. Together they cover a count, a timer, a simple check, and a checklist.
• A calendar and short reports for the week, month, and year.
• A focus room with a timer and sound.
• A journal: notes with tags.
• One-off tasks for a single day. You can edit them. They do not count toward the habit score.
• A home-screen widget.
• Reminders at a set time. A notification can be snoozed for 10 minutes.

Where the data lives
Habits stay on the phone. Google sign-in is optional. After you sign in, autosave is already on: a change reaches the cloud in a few seconds, and a copy stays on the phone. If the phone and the cloud differ, the app asks which copy to keep. You can also save a backup file without an account.

No ads
Data is not sold and is not shared with advertising networks.

Account
You can delete the HabitBuilder account in the app: Me → the name card → Delete account. Your Google account stays.

Languages: Ukrainian, English, Polish, Spanish, French, German, and Portuguese.

Premium
The app is free to use. HabitBuilder Premium is an optional subscription billed by Google Play: a monthly plan and a yearly plan. The price is shown before you confirm. You can cancel in Google Play. Premium removes the free limits on habits, tasks, and reminders.
```

### Українська картка

**App name**

```
HabitBuilder: Трекер звичок
```

**Short description**

```
Трекер звичок: серія, нагадування, фокус, нотатки. Дані на телефоні.
```

**Full description**

```
HabitBuilder — трекер звичок для телефону: відмітити день, порахувати повтори, засікти час або пройти чек-лист.

Що є в додатку
• Серія днів і заморозка, якщо день пропущено.
• Старт звички з обраного дня, наприклад з понеділка.
• Період звички: 21 або 30 днів.
• Готові набори на екрані нової звички: ранок, рух, фокус і вечір. Разом у них є кількість, час, просте виконання і чек-лист.
• Календар і короткі звіти за тиждень, місяць і рік.
• Кімната фокусу з таймером і звуком.
• Щоденник: нотатки з тегами.
• Разові справи на свій день. Їх можна змінити. У відсоток звичок вони не входять.
• Віджет на домашній екран.
• Нагадування в заданий час. Сповіщення можна відкласти на 10 хвилин.

Де лежать дані
Звички зберігаються на телефоні. Вхід через Google не обов’язковий. Після входу автозбереження вже увімкнене: зміна за кілька секунд сама йде в хмару, а копія лишається на телефоні. Якщо телефон і хмара різні, додаток питає, яку залишити. Файл копії можна зберегти і без акаунта.

Без реклами
Дані не продаються і не передаються рекламним мережам.

Акаунт
Видалити акаунт HabitBuilder можна в додатку: Я → картка з іменем → Видалити акаунт. Акаунт Google при цьому лишається.

Мови: українська, англійська, польська, іспанська, французька, німецька, португальська.

Преміум
Додатком можна користуватися безкоштовно. HabitBuilder Преміум — необов’язкова підписка через Google Play: план на місяць і план на рік. Ціну видно до підтвердження. Скасувати можна в Google Play. Преміум знімає безкоштовні межі на звички, справи й нагадування.
```

Кількість користувачів і відгуки в опис не додавай. Суму в доларах у текст картки теж не став: ціну для кожної країни показує Play у вікні покупки.

## 4. Privacy policy

| Поле | Відповідь |
| --- | --- |
| Privacy policy URL | `https://foliotap-habitbuilder.netlify.app/privacy/` |

Те саме посилання має бути в додатку, не лише на сайті.

## 5. Ads

**Does your app contain ads?** No.

Рекламних SDK немає. Advertising ID не використовується. Якщо окремо питають про рекламний ідентифікатор: **No**.

## 6. App access

**All functionality is available without special access.**

Рецензент відкриває звички, фокус, календар, нотатки і фінанси без логіна. Вхід Google лише додає хмарну копію. Логін і пароль для перевірки не потрібні.

## 7. Ads? уже вище. Target audience and content

Вік: **13–15, 16–17, 18 and over**. Групи до 13 років не вибирай.

| Питання | Відповідь |
| --- | --- |
| Чи додаток призначений дітям | No |
| Чи приваблює дітей | No |
| Чи є необмежене спілкування між користувачами | No. Нотатки лишаються в акаунті людини, спільної стрічки немає. |
| Чи продається цифровий контент | Yes. Підписка Преміум. Додаток не для дітей до 13, окремої дитячої вітрини немає. |

Families policy не вмикається, бо дітей у аудиторії немає.

## 8. Content rating

Категорія опитувальника: **Utility, Productivity, Communication, or Other** (не гра). Далі **No**, крім цифрових покупок.

| Тема | Відповідь |
| --- | --- |
| Насильство | No |
| Сексуальний або оголений контент | No |
| Лайка | No |
| Наркотики, алкоголь, тютюн | No |
| Азартні ігри, ставки, лутбокси | No |
| Користувачі спілкуються між собою або діляться контентом публічно | No |
| Ділиться геолокацією з іншими користувачами | No |
| Цифрові покупки | Yes. Підписка Преміум через Google Play. Картку додаток не бачить. |
| Обмін особистою інформацією користувача з іншими користувачами | No |

Через цифрові покупки рейтинг може стати вищим за «усім вікам». Це нормально для підписки. Решту тем лишай No.

## 9. News

Це не новинний і не журнальний додаток. Якщо форма все ж відкрилась: **не вибирай жодного типу новин**. HabitBuilder не публікує новини, поточні події чи журнал.

## 10. Government

**No.** Додаток не державний і не зроблений для держоргану.

## 11. Financial features

**My app does not provide any financial features.**

Підписка Преміум сюди не входить. Ця форма про банки, кредити, гаманці, перекази і фінансові поради. Продаж власної підписки заявляється в Monetize → Products, не тут.

Не вибирай Banking, loans, payments, wallets, trading, insurance чи Financial advice. Екран фінансів лише записує суми й теги, які людина ввела сама. Грошей не переказує і кредитів не дає. У Data safety ці записи і статус підписки заявлені окремо, див. розділ 13.

## 12. Health apps

**My app does not have any health features.**

Не вибирай Activity and fitness, nutrition, sleep, stress, medical чи Health Connect. Немає датчиків, пульсу, медичних висновків і доступу до Health Connect. Екран настрою в навігації відсутній. Галочка звички «рух» не є записом тренування з тіла.

## 13. Data safety

### Збір і захист

| Питання | Відповідь |
| --- | --- |
| Does your app collect or share any of the required user data types? | Yes |
| Is all of the user data collected by your app encrypted in transit? | Yes. З’єднання з Google, Supabase і Sentry йдуть через TLS. |
| Which account creation methods does your app support? | OAuth (Google). Імені користувача з паролем немає. |
| Do you provide a way for users to request that their data is deleted? | Yes |
| Account deletion URL | `https://foliotap-habitbuilder.netlify.app/delete-account/` |
| Можна видалити частину даних без видалення акаунта | Yes. Окремі звички, справи і нотатки видаляються в додатку. |

Вихід із акаунта хмарну копію не видаляє. Видалення: Me → картка з іменем → Delete account, або лист на `foliotaplabs@gmail.com` із темою `Delete my HabitBuilder account`.

«Shared» ніде не став. Google, Supabase і Sentry обробляють дані для HabitBuilder, це не передача третім сторонам для їхніх власних цілей і не продаж. Рекламних мереж немає.

Не вибирай: Location, Personal info → Phone, Address, Race, Political or religious beliefs, Sexual orientation, Photos, Videos, Audio, Files and docs, Calendar, Contacts, SMS, Web browsing, Health, Messages, Installed apps, Device or other IDs як рекламний ідентифікатор. Файл резервної копії людина зберігає сама, HabitBuilder цей файл не отримує.

Фото профілю Google додаток не зберігає. У картці Me показується літера імені. Photos не відмічай.

### Personal info → Name

| Поле | Відповідь |
| --- | --- |
| Collected / Shared | Collected |
| Ephemeral | No |
| Required or optional | Optional. Без входу ім’я лишається на телефоні. |
| Purposes | App functionality, Account management |

Ім’я з Google і ім’я, яке людина змінила в додатку, потрапляють у хмарну копію після входу.

### Personal info → Email address

| Поле | Відповідь |
| --- | --- |
| Collected / Shared | Collected |
| Ephemeral | No |
| Required or optional | Optional |
| Purposes | App functionality, Account management |

Лише після входу через Google. Пароль HabitBuilder не створює і не зберігає.

### Financial info → Other financial info

| Поле | Відповідь |
| --- | --- |
| Collected / Shared | Collected |
| Ephemeral | No |
| Required or optional | Optional. Екран можна не відкривати, вхід не обов’язковий. |
| Purposes | App functionality |

Суми, теги й коментарі, які людина сама вписала. Після входу вони входять в одну хмарну копію. Це не номер картки. Номер картки лишається в Google Play.

### App activity → User-generated content

| Поле | Відповідь |
| --- | --- |
| Collected / Shared | Collected |
| Ephemeral | No |
| Required or optional | Optional |
| Purposes | App functionality |

Звички, разові справи, нотатки журналу з тегами, лічильники фокусу. Після входу це одна копія в Supabase.

### App info and performance → Crash logs

| Поле | Відповідь |
| --- | --- |
| Collected / Shared | Collected |
| Ephemeral | No |
| Required or optional | Required. У релізній збірці звіти йдуть без окремого вимикача. |
| Purposes | Analytics |

Sentry отримує помилку, стек, версію додатка, версію Android, модель пристрою. `sendDefaultPii` вимкнено, знімки екрана не додаються. Пошти, назв звичок і нотаток у звіті немає.

### App info and performance → Diagnostics

| Поле | Відповідь |
| --- | --- |
| Collected / Shared | Collected |
| Ephemeral | No |
| Required or optional | Required |
| Purposes | Analytics |

У релізі Sentry надсилає трасування продуктивності для частини сесій (`tracesSampleRate` 0,2): технічні часи роботи, не вміст звичок.

### Personal info → User IDs

| Поле | Відповідь |
| --- | --- |
| Collected / Shared | Collected |
| Ephemeral | No |
| Required or optional | Optional |
| Purposes | App functionality, Account management |

Ідентифікатор акаунта Google і користувача Supabase, щоб прив’язати хмарну копію. Лише після входу.

### Financial info → Purchase history

| Поле | Відповідь |
| --- | --- |
| Collected / Shared | Collected |
| Ephemeral | No |
| Required or optional | Optional. Підписка не обов’язкова. У хмару статус потрапляє лише після входу. |
| Purposes | App functionality |

У копію після входу входять позначка преміуму, план (`month` або `year`) і дата кінця періоду. Номер картки, CVV і платіжна адреса не збираються: їх обробляє Google Play.

### Що побачить людина в картці

Дані збираються, у дорозі зашифровані, акаунт можна видалити. Збір імені, пошти, фінансових записів, історії покупки преміуму, вмісту і ідентифікатора акаунта необов’язковий. Журнали збоїв і діагностика потрібні для роботи релізу. Дані не продаються.

## 14. Точні будильники

У маніфесті є `SCHEDULE_EXACT_ALARM`. `USE_EXACT_ALARM` немає.

**Why does your app use exact alarms?**

```
HabitBuilder schedules habit and task reminders at the time the user chooses. SCHEDULE_EXACT_ALARM is used only so those reminders can fire on time. The user can deny the permission, and Android may then deliver the reminder later. Exact alarms are not used for advertising or analytics.
```

## 15. Країни, ціна, тест

| Поле | Відповідь |
| --- | --- |
| Countries | усі, якщо немає причини закривати окрему країну |
| Price | Free. Платять за підписку, не за файл додатка. |
| Subscriptions | Два товари в Monetize → Products → Subscriptions. Ідентифікатори в застосунку: `premium_monthly` і `premium_yearly`. Базова ціна США: Monthly **$1.99**, Yearly **$11.99**. Інші країни Play порахує сам. |
| Lifetime | Окремий разовий товар у Monetize → Products → In-app products, не підписка. Ідентифікатор: `premium_lifetime`. Базова ціна США: **$22.99**. |
| Advertising ID declaration | No |
| Photo and video permissions | No. Додаток не просить фото, відео і галерею. |
| Location permissions | No |
| Foreground service | No. `WAKE_LOCK` тримає екран під час фокусу, це не foreground service. |
| Content rating contact email | `foliotaplabs@gmail.com` |
| Data encrypted at rest / independent security review | Не заявляй окремий аудит. У формі достатньо Yes на шифрування в дорозі і Yes на видалення даних. |

У Internal testing можна поставити ту саму картку. Окремі відповіді для тестової доріжки не потрібні: Data safety описує те, що реально є в завантаженій збірці.

## 16. Що ще має збігатися зі збіркою

- Пакет `com.habitbuilder.app` після першої публікації не змінюється.
- У релізний Android-клієнт Google Cloud доданий SHA-1 саме того ключа, яким підписаний AAB. Інакше вхід Google на релізі не відкриється.
- У додатку є посилання на політику і шлях Me → картка з іменем → Delete account.
- Локальна кнопка «картка / Google Pay» замінена на Google Play Billing. Інакше рецензент бачить продаж повз магазин, а відповідь про підписку не збігається зі збіркою.
