import zumrad1 from '../assets/images/zumrad_page_1_1795008845804.jpg';
import zumrad2 from '../assets/images/zumrad_page_2_1795008846941.jpg';
import zumrad3 from '../assets/images/zumrad_page_3_1795008847866.jpg';
import zumrad4 from '../assets/images/zumrad_page_4_1795008848300.jpg';

import sholgom1 from '../assets/images/sholgom_page_1_1795008848818.jpg';
import sholgom2 from '../assets/images/sholgom_page_2_1795008848384.jpg';
import sholgom3 from '../assets/images/sholgom_page_3_1795008862833.jpg';
import sholgom4 from '../assets/images/sholgom_page_4_clean_1795008881240.jpg';

import tulki1 from '../assets/images/tulki_turna_page_1_1795008864542.jpg';
import tulki2 from '../assets/images/tulki_turna_page_2_1795008864953.jpg';
import tulki3 from '../assets/images/tulki_turna_page_3_1795008865473.jpg';
import tulki4 from '../assets/images/tulki_turna_page_4_1795008865505.jpg';

import tarvuz1 from '../assets/images/tarvuz_page_1_1795008881402.jpg';
import tarvuz2 from '../assets/images/tarvuz_page_2_1795008882033.jpg';
import tarvuz3 from '../assets/images/tarvuz_page_3_1795008882282.jpg';
import tarvuz4 from '../assets/images/tarvuz_page_4_1795008883881.jpg';

import toqmoq1 from '../assets/images/toqmoq_page_1_1795008883548.jpg';
import toqmoq2 from '../assets/images/toqmoq_page_2_1795008901461.jpg';
import toqmoq3 from '../assets/images/toqmoq_page_3_1795008901187.jpg';
import toqmoq4 from '../assets/images/toqmoq_page_4_1795008901797.jpg';

import susambil1 from '../assets/images/susambil_page_1_1795008902428.jpg';
import susambil2 from '../assets/images/susambil_page_2_1795008902206.jpg';
import susambil3 from '../assets/images/susambil_page_3_1795008903546.jpg';
import susambil4 from '../assets/images/susambil_page_4_1795008903567.jpg';

export type TaleDifficulty = 'easy' | 'hard';
export type TaleLang = 'uz' | 'ru' | 'en';

export interface TaleGlossaryWord {
  word: string;
  meaning: string;
}

export interface TaleLocalizedPage {
  heading: string;
  sentences: string[];
  glossary?: TaleGlossaryWord[];
}

export interface FairyTalePage {
  pageNumber: number;
  image: string;
  uz: TaleLocalizedPage;
  ru: TaleLocalizedPage;
  en: TaleLocalizedPage;
}

export interface FairyTale {
  id: string;
  difficulty: TaleDifficulty;
  ageLabel: Record<TaleLang, string>;
  readMinutes: number;
  emoji: string;
  accentColor: 'rose' | 'amber' | 'emerald' | 'indigo' | 'violet' | 'cyan';
  coverImage: string;
  title: Record<TaleLang, string>;
  subtitle: Record<TaleLang, string>;
  moral: Record<TaleLang, string>;
  pages: FairyTalePage[];
}

export const FAIRY_TALES: FairyTale[] = [
  // =========================================================================
  // EASY TALES (Kichiklar uchun — sodda so'zlar va qisqa jumlalar)
  // =========================================================================
  {
    id: 'zumrad-va-qimmat',
    difficulty: 'easy',
    ageLabel: {
      uz: '3–6 yosh · Oson',
      ru: '3–6 лет · Лёгкая',
      en: 'Ages 3–6 · Easy',
    },
    readMinutes: 3,
    emoji: '🌸',
    accentColor: 'rose',
    coverImage: zumrad1,
    title: {
      uz: 'Zumrad va Qimmat',
      ru: 'Зумрад и Киммат',
      en: 'Zumrad and Qimmat',
    },
    subtitle: {
      uz: "Mehribonlik va odob har doim baxt olib kelishi haqida shirin ertak.",
      ru: 'Добрая сказка о том, как вежливость и доброе сердце приносят счастье.',
      en: 'A sweet tale about how kindness and politeness always bring joy.',
    },
    moral: {
      uz: "Kim mehribon, halol va xushmuomala bo'lsa, hamma uni yaxshi ko'radi va baxt topadi.",
      ru: 'Кто добр, трудолюбив и вежлив, того все любят, и к тому всегда приходит счастье.',
      en: 'Those who are kind, helpful, and polite are loved by everyone and find true happiness.',
    },
    pages: [
      {
        pageNumber: 1,
        image: zumrad1,
        uz: {
          heading: 'Mehribon qizaloq Zumrad',
          sentences: [
            "Bir bor ekan, bir yo'q ekan, chiroyli bog'da Zumrad ismli mehribon qiz yashar ekan.",
            "U har kuni erta uyg'onar, hovlini supurar va rang-barang gullarga suv quyar ekan.",
            "Gullar va o'rik daraxti ham Zumradning mehridan xursand bo'lib, chiroyli ochilar ekan.",
          ],
        },
        ru: {
          heading: 'Добрая девочка Зумрад',
          sentences: [
            'Жила-была в красивом саду добрая и трудолюбивая девочка по имени Зумрад.',
            'Каждое утро она просыпалась рано, подметала двор и поливала яркие цветы.',
            'Цветы и цветущий сад радовались её заботе и тянулись к тёплому солнышку.',
          ],
        },
        en: {
          heading: 'Kind Little Zumrad',
          sentences: [
            'Once upon a time, a sweet and kind girl named Zumrad lived in a sunny garden.',
            'Every morning she woke up early, swept the yard, and watered the colorful flowers.',
            'All the blossoms and trees smiled under her gentle care and bloomed brightly.',
          ],
        },
      },
      {
        pageNumber: 2,
        image: zumrad2,
        uz: {
          heading: "Sehrli o'rmondagi yo'l",
          sentences: [
            "Bir kuni Zumrad gullar terib yurib, chiroyli ertak o'rmoniga kirib qolibdi.",
            "Kichkina qushchalar unga qo'shiq aytib, toshli yo'lak bo'ylab yo'l ko'rsatishibdi.",
            "Yo'l oxirida esa iliq chiroqlari yonib turgan shinam yog'och uycha ko'rinibdi.",
          ],
        },
        ru: {
          heading: 'Дорожка в волшебном лесу',
          sentences: [
            'Однажды Зумрад пошла собирать цветы и забрела в светлый сказочный лес.',
            'Весёлые птички запели песенку и показали ей дорожку среди душистых трав.',
            'В конце тропинки показался уютный деревянный домик с тёплыми огоньками в окнах.',
          ],
        },
        en: {
          heading: 'The Sparkling Forest Path',
          sentences: [
            'One sunny day, Zumrad wandered down a magical forest path covered in wildflowers.',
            'Cheerful songbirds fluttered beside her and showed her the glowing stepping stones.',
            'At the end of the path stood a cozy wooden cottage shining with warm golden light.',
          ],
        },
      },
      {
        pageNumber: 3,
        image: zumrad3,
        uz: {
          heading: 'Mehribon buvi va qizil sandiqcha',
          sentences: [
            "Uyda kulib turgan mehribon buvijon yashar ekan.",
            "Zumrad buvijonga salom berib, uy ishlariga yordam beribdi va mazali choy damlabdi.",
            "Buvijon xursand bo'lib, unga yulduzchalar bilan bezatilgan sehrli qizil sandiqcha sovg'a qilibdi.",
          ],
        },
        ru: {
          heading: 'Добрая бабушка и красный сундучок',
          sentences: [
            'В домике жила приветливая бабушка с добрыми глазами.',
            'Зумрад вежливо поздоровалась, помогла по хозяйству и налила ей ароматного чая.',
            'Бабушка обрадовалась и подарила девочке волшебный красный сундучок со звёздным светом.',
          ],
        },
        en: {
          heading: 'The Magic Red Chest',
          sentences: [
            'Inside the cozy cottage lived a kind, smiling grandmother.',
            'Zumrad greeted her politely, helped tidy the room, and shared warm tea together.',
            'The grandmother was delighted and gifted Zumrad a glowing red chest filled with golden starlight.',
          ],
        },
      },
      {
        pageNumber: 4,
        image: zumrad4,
        uz: {
          heading: 'Baxtli qaytish va bayram',
          sentences: [
            "Zumrad uyiga qaytib, otajonini bag'riga bosibdi va sovg'alarni bo'lishibdi.",
            "Sandiqcha ichidan oltin nurlar, shirin mevalar va quvonch sochilibdi.",
            "Shundan beri ular kamalak ostidagi chiroyli bog'da tinch va baxtli yashashibdi.",
          ],
        },
        ru: {
          heading: 'Счастливое возвращение',
          sentences: [
            'Зумрад вернулась домой, крепко обняла отца и поделилась чудесными подарками.',
            'Из волшебного сундучка засияли золотые огоньки, цветы и радость для всей семьи.',
            'С тех пор они жили дружно, весело и счастливо под яркой радугой.',
          ],
        },
        en: {
          heading: 'A Joyful Celebration',
          sentences: [
            'Zumrad returned home safely, hugged her happy father, and shared the golden gifts.',
            'Flowers bloomed brighter, little birds sang, and kindness filled their whole courtyard.',
            'From that day on, they lived joyfully together beneath the rainbow sky.',
          ],
        },
      },
    ],
  },

  {
    id: 'sholgom',
    difficulty: 'easy',
    ageLabel: {
      uz: '3–6 yosh · Oson',
      ru: '3–6 лет · Лёгкая',
      en: 'Ages 3–6 · Easy',
    },
    readMinutes: 3,
    emoji: '🌱',
    accentColor: 'amber',
    coverImage: sholgom1,
    title: {
      uz: "Sholg'om",
      ru: 'Репка',
      en: 'The Giant Turnip',
    },
    subtitle: {
      uz: "Birlik va ahillik bilan har qanday katta ishni uddalash mumkinligi haqida ertak.",
      ru: 'Весёлая сказка о том, как дружба и помощь друг другу творят чудеса.',
      en: 'A cheerful story about how teamwork and helping each other solve big tasks.',
    },
    moral: {
      uz: "Kuch — birlikda! Hatto eng kichkina yordamchi ham katta g'alabaga hissa qo'shadi.",
      ru: 'Сила в дружбе и единстве! Даже самый маленький помощник очень важен.',
      en: 'Unity makes us strong! Even the tiniest helper makes the biggest difference.',
    },
    pages: [
      {
        pageNumber: 1,
        image: sholgom1,
        uz: {
          heading: "Bobo ekkan sehrli urug'",
          sentences: [
            "Bir kuni mehribon bobo bog'ga kichkina sholg'om urug'ini ekibdi.",
            "U har tong urug'ga suv quyib: «Katta-katta o'sgin, shirin sholg'omjon!» — deb erkalabdi.",
            "Quyosh nur sochib, kapalaklar urug' atrofida raqsga tushishibdi.",
          ],
        },
        ru: {
          heading: 'Волшебное зёрнышко',
          sentences: [
            'Посадил однажды добрый дедушка в саду маленькое золотое зёрнышко репки.',
            'Каждое утро он поливал его и ласково приговаривал: «Расти, репка, сладкая да крепкая!»',
            'Тёплое солнышко согревало землю, а бабочки кружились над грядкой.',
          ],
        },
        en: {
          heading: 'Planting the Tiny Seed',
          sentences: [
            'One bright morning, a cheerful grandfather planted a tiny turnip seed in his garden.',
            'Every day he watered it gently and smiled: "Grow big and sweet, little turnip!"',
            'Warm sunbeams and colorful butterflies danced above the soft garden soil.',
          ],
        },
      },
      {
        pageNumber: 2,
        image: sholgom2,
        uz: {
          heading: "Bahaybat oltin sholg'om",
          sentences: [
            "Sholg'om o'sib-o'sib, juda katta va oltin rang bo'lib ketibdi!",
            "Bobo bargidan ushlab tortibdi, tortibdi, lekin sholg'omni sug'ura olmabdi.",
            "Shunda bobo buvijonni yordamga chaqiribdi.",
          ],
        },
        ru: {
          heading: 'Огромная золотая репка',
          sentences: [
            'Выросла репка большая-пребольшая, словно настоящее золотое солнышко!',
            'Стал дедушка репку из земли тянуть: тянет-потянет, а вытянуть не может.',
            'Тогда позвал дедушка на помощь добрую бабушку.',
          ],
        },
        en: {
          heading: 'The Enormous Turnip',
          sentences: [
            'The turnip grew bigger and bigger until it glowed like a giant golden sun!',
            'Grandpa grabbed the green leaves and pulled and pulled, but it would not budge.',
            'So Grandpa smiled and called Grandma to come and help.',
          ],
        },
      },
      {
        pageNumber: 3,
        image: sholgom3,
        uz: {
          heading: "Ahil jamoa yordamga keldi",
          sentences: [
            "Buvi bobodan, nabira qiz buvidan, kuchukcha nabiradan ushlabdi.",
            "Ularning ortidan quvnoq mushukcha va eng kichkina sichqoncha ham qo'shilibdi!",
            "Endi hammalari birgalikda: «Bir, ikki, uch!» — deb qattiq tortishibdi.",
          ],
        },
        ru: {
          heading: 'Дружная команда',
          sentences: [
            'Бабушка взялась за дедушку, внучка — за бабушку, весёлый щенок — за внучку.',
            'К ним поспешили пушистая кошечка и самый маленький серый мышонок!',
            'Взялись все дружно вместе и потянули: «Раз, два, три!»',
          ],
        },
        en: {
          heading: 'Pulling Together as One Team',
          sentences: [
            'Grandma held Grandpa, the granddaughter held Grandma, and the happy puppy held on tight.',
            'Soon the fluffy orange cat and the tiniest little mouse joined the chain too!',
            'All together they cheered and pulled with all their might: "One, two, three!"',
          ],
        },
      },
      {
        pageNumber: 4,
        image: sholgom4,
        uz: {
          heading: "G'alaba va shirin ziyofat",
          sentences: [
            "Chirs! Katta oltin sholg'om yerdan sakrab chiqibdi!",
            "Hamma xursand bo'lib qarsak chalibdi va bog'da chiroyli dasturxon yozishibdi.",
            "Birgalikda pishirilgan sho'rva hammaga juda mazali tuyulibdi!",
          ],
        },
        ru: {
          heading: 'Радостный пир в саду',
          sentences: [
            'Хлоп — и выскочила огромная золотая репка из земли!',
            'Все весело засмеялись, захлопали в ладоши и накрыли праздничный стол в саду.',
            'Дружная каша и суп из репки оказались самыми вкусными на свете!',
          ],
        },
        en: {
          heading: 'A Joyful Garden Feast',
          sentences: [
            'Pop! Out came the giant golden turnip right into the sunny garden!',
            'Everyone clapped, laughed, and gathered around a festive table under glowing lanterns.',
            'Sharing the delicious meal together made everyone feel proud and happy.',
          ],
        },
      },
    ],
  },

  {
    id: 'tulki-bilan-turna',
    difficulty: 'easy',
    ageLabel: {
      uz: '3–6 yosh · Oson',
      ru: '3–6 лет · Лёгкая',
      en: 'Ages 3–6 · Easy',
    },
    readMinutes: 3,
    emoji: '🦊',
    accentColor: 'cyan',
    coverImage: tulki1,
    title: {
      uz: 'Tulki bilan Turna',
      ru: 'Лиса и Журавль',
      en: 'The Fox and the Crane',
    },
    subtitle: {
      uz: "Mehmondo'stlik va do'stning ko'nglini tushunish haqida quvnoq hikoya.",
      ru: 'Сказка о том, как важно заботиться о друзьях с уважением.',
      en: 'A playful story about caring for friends and thoughtful hospitality.',
    },
    moral: {
      uz: "O'zingga nimani ravo ko'rsang, do'stingga ham shuni ilin — haqiqiy do'stlik mehrdadir.",
      ru: 'Относись к другим так, как хочешь, чтобы относились к тебе — в этом секрет дружбы.',
      en: 'Treat friends with thoughtfulness and respect, and friendship will always shine.',
    },
    pages: [
      {
        pageNumber: 1,
        image: tulki1,
        uz: {
          heading: "Daryo bo'yidagi do'stlik",
          sentences: [
            "Zilol daryo bo'yida chaqqon Tulki va uzun bo'yli Turna uchrashib qolibdi.",
            "Ular tezda do'stlashib, bir-biriga tabassum qilishibdi.",
            "Tulki Turnani o'z uyiga issiq sho'rva ichishga mehmonga chaqiribdi.",
          ],
        },
        ru: {
          heading: 'Знакомство у ручья',
          sentences: [
            'На берегу чистого ручья встретились рыжая Лисичка и длинноногий Журавль.',
            'Они весело подружились и улыбнулись друг другу.',
            'Лисичка пригласила Журавля к себе в гости на вкусный горячий суп.',
          ],
        },
        en: {
          heading: 'Friends by the Stream',
          sentences: [
            'Beside a sparkling blue stream, a clever little Fox and a tall white Crane became friends.',
            'They greeted each other warmly with bright smiles among the wildflowers.',
            'Fox happily invited Crane to come over for a warm bowl of soup.',
          ],
        },
      },
      {
        pageNumber: 2,
        image: tulki2,
        uz: {
          heading: 'Yassi likopchadagi sho‘rva',
          sentences: [
            "Tulki mazali sho'rvani keng va yassi likopchaga quyib kelibdi.",
            "Turna uzun tumshug'i bilan «taq-taq» uribdi, lekin sho'rvadan icholmabdi.",
            "Tulki esa bir zumda o'z likopchasini yalab tugatib qo'yibdi.",
          ],
        },
        ru: {
          heading: 'Угощение на плоской тарелке',
          sentences: [
            'Лисичка разлила ароматный суп в широкие плоские тарелки.',
            'Журавль стучал длинным клювом: «Тук-тук!», но так ничего и не смог съесть.',
            'А Лисичка быстро вылизала свою тарелку и даже не заметила неловкости.',
          ],
        },
        en: {
          heading: 'Soup on a Flat Plate',
          sentences: [
            'Fox poured steaming golden soup onto a wide, shallow flat plate.',
            'Crane tapped and tapped with his long beak, but could not sip a single drop.',
            'Meanwhile, Fox lapped up the soup in no time at all.',
          ],
        },
      },
      {
        pageNumber: 3,
        image: tulki3,
        uz: {
          heading: "Ingichka ko'zadagi taom",
          sentences: [
            "Ertasi kuni Turna Tulkini ko'l bo'yidagi bog'iga mehmonga chaqiribdi.",
            "Turna mazali taomni og'zi tor, baland naqshli ko'zaga solib qo'yibdi.",
            "Tulki ko'za atrofida aylanibdi, ammo tumshug'i ko'zaga sig'mabdi.",
          ],
        },
        ru: {
          heading: 'Угощение в высоком кувшине',
          sentences: [
            'На следующий день Журавль позвал Лисичку к себе в гости у красивого озера.',
            'Он положил вкусное угощение в высокий расписной кувшин с узким горлышком.',
            'Лисичка крутилась вокруг кувшина, но достать до еды никак не могла.',
          ],
        },
        en: {
          heading: 'The Tall Ceramic Pitcher',
          sentences: [
            'The next day, Crane invited Fox to his peaceful lakeside reed garden.',
            'Crane served delicious treats inside a tall, narrow painted ceramic pitcher.',
            'Fox peeked inside curiously, but her snout could not fit through the narrow neck.',
          ],
        },
      },
      {
        pageNumber: 4,
        image: tulki4,
        uz: {
          heading: "Haqiqiy do'stona dasturxon",
          sentences: [
            "Shunda Tulki ham, Turna ham bir-birini tushunib, kulib yuborishibdi!",
            "Ular bog'dagi stolga Tulki uchun kosa, Turna uchun esa baland ko'za qo'yishibdi.",
            "Endi ikkala do'st ham mazza qilib ovqatlanib, abadiy ahil do'st bo'lib qolishibdi.",
          ],
        },
        ru: {
          heading: 'Настоящая дружба',
          sentences: [
            'Тут и Лисичка, и Журавль всё поняли и весело рассмеялись!',
            'Они поставили на стол удобную миску для Лисы и высокий кувшинчик для Журавля.',
            'С того дня друзья всегда заботились друг о друге и дружили крепко-накрепко.',
          ],
        },
        en: {
          heading: 'Sharing with Care',
          sentences: [
            'Both Fox and Crane understood the lesson and laughed kindly together!',
            'They set a cozy bowl for Fox and a tall pitcher for Crane on the sunny garden table.',
            'Enjoying the meal side by side, they became the very best of friends forever.',
          ],
        },
      },
    ],
  },

  // =========================================================================
  // HARD / ADVANCED TALES (Kattalar uchun — chuqur mazmun va murakkab so'zlar)
  // =========================================================================
  {
    id: 'oltin-tarvuz',
    difficulty: 'hard',
    ageLabel: {
      uz: '7+ yosh · Murakkab',
      ru: '7+ лет · Сложная',
      en: 'Ages 7+ · Advanced',
    },
    readMinutes: 5,
    emoji: '🍉',
    accentColor: 'emerald',
    coverImage: tarvuz1,
    title: {
      uz: 'Oltin Tarvuz',
      ru: 'Золотой арбуз',
      en: 'The Golden Watermelon',
    },
    subtitle: {
      uz: "Muruvvat, shukronalik va ta'magirlik oqibati haqidagi chuqur ma'noli xalq ertagi.",
      ru: 'Глубокая народная притча о бескорыстном милосердии, благодарности и последствиях жадности.',
      en: 'A profound folk parable exploring compassion, gratitude, and the folly of avarice.',
    },
    moral: {
      uz: "Beg'araz qilingan yaxshilik va qanoat insonni yuksaltiradi; ta'magirlik va hasad esa barcha barakani yo'qotadi.",
      ru: 'Искреннее бескорыстие и благодарность возвышают душу, тогда как алчность и зависть разрушают благополучие.',
      en: 'Selfless benevolence elevates the spirit and brings lasting blessings, whereas greed forfeits every gift.',
    },
    pages: [
      {
        pageNumber: 1,
        image: tarvuz1,
        uz: {
          heading: 'Halol mehnat va qanoatli dehqon',
          sentences: [
            "Qadim zamonda moviy gumbazli ko'hna shahar etagida halol mehnat bilan kun kechiradigan kamtar dehqon yashagan ekan.",
            "Uning bor-yo'g'i kichkina polizi bo'lsa-da, u taqdiridan nolimas, har bir niholni sabr-toqat va muhabbat bilan parvarishlar edi.",
            "Tong saharda quyosh zarrin nurlarini sochganida, dehqon shukronalik ila yer chopar, qo'shnilariga ham doimo muruvvat ko'rsatar ekan.",
          ],
          glossary: [
            { word: 'Qanoat', meaning: "Bor narsaga shukr qilib, ortiqcha nafsga berilmaslik fazilati" },
            { word: 'Shukronalik', meaning: "Berilgan ne'matlar va hayot uchun minnatdorlik hissi" },
            { word: 'Muruvvat', meaning: "Beg'araz yordam, mehr-shafqat va saxovat ko'rsatish" },
          ],
        },
        ru: {
          heading: 'Бескорыстный труженик',
          sentences: [
            'В давние времена у подножия древнего города с бирюзовыми куполами жил скромный, честный земледелец.',
            'Хотя владел он лишь небольшим участком земли, он никогда не роптал на судьбу, с терпением и любовью взращивая каждый росток.',
            'На рассвете, при первых лучах солнца, он с благодарностью трудился в поле и всегда проявлял великодушие к соседям.',
          ],
          glossary: [
            { word: 'Скромность', meaning: 'Сдержанность, отсутствие гордыни и чрезмерных притязаний' },
            { word: 'Великодушие', meaning: 'Высокодуховное свойство прощать, помогать и желать добра' },
            { word: 'Роптать', meaning: 'Выражать недовольство своей участью или трудностями' },
          ],
        },
        en: {
          heading: 'The Humble Cultivator',
          sentences: [
            'Long ago, beneath the turquoise domes of an ancient Silk Road city, lived a modest and upright farmer.',
            'Though he possessed only a small patch of earth, he tended every tender vine with unwavering perseverance and gratitude.',
            'At daybreak, he welcomed the golden sunrise with contentment, ever ready to extend quiet benevolence to those around him.',
          ],
          glossary: [
            { word: 'Perseverance', meaning: 'Steady persistence despite difficulty or delay in achieving something' },
            { word: 'Contentment', meaning: 'A state of peaceful satisfaction with what one possesses' },
            { word: 'Benevolence', meaning: 'The quality of being well-meaning, generous, and compassionate' },
          ],
        },
      },
      {
        pageNumber: 2,
        image: tarvuz2,
        uz: {
          heading: 'Yarador laylakka ko‘rsatilgan shafqat',
          sentences: [
            "Kunlardan bir kun poliz chetidagi maysazorga qanoti lat yegan oppoq laylak qo'nibdi va uchishga majoli qolmabdi.",
            "Dehqon darhol ishini to'xtatib, qushning jarohatini toza mato bilan mehr bilan bog'labdi hamda unga zilol suv keltiribdi.",
            "Bir necha hafta davomida u laylakni beg'araz parvarishlab, qushcha sog'aygach, uni osmon kengliklariga qo'yib yuboribdi.",
          ],
          glossary: [
            { word: 'Shafqat', meaning: "Ojiz yoki jabrlangan jonzotga nisbatan chuqur rahm-shafqat" },
            { word: "Beg'araz", meaning: "Hech qanday evaz yoki manfaat kutmasdan qilingan" },
            { word: 'Majol', meaning: "Jismoniy quvvat, kuch-g'ayrat" },
          ],
        },
        ru: {
          heading: 'Сострадание к раненому аисту',
          sentences: [
            'Однажды на изумрудный луг у края бахчи опустился белый аист с повреждённым крылом, потерявший силы для полёта.',
            'Земледелец тотчас оставил труды, бережно перевязал рану чистой тканью и напоил измученную птицу студёной водой.',
            'Несколько недель он бескорыстно выхаживал пернатого гостя, а когда крыло окрепло, с лёгким сердцем отпустил его ввысь.',
          ],
          glossary: [
            { word: 'Сострадание', meaning: 'Глубокое сочувствие и готовность облегчить чужую боль' },
            { word: 'Бескорыстно', meaning: 'Не преследуя личной выгоды или вознаграждения' },
            { word: 'Студёная', meaning: 'Очень холодная, чистая и освежающая' },
          ],
        },
        en: {
          heading: 'Compassion for the Wounded Stork',
          sentences: [
            'One twilight, a graceful white stork with an injured wing descended onto the dewy meadow beside the farmer’s melon patch.',
            'Setting aside his tools, the farmer gently bound the fractured wing with soft linen and offered cool, crystal-clear water.',
            'For weeks he nursed the creature with selfless devotion until, fully restored, the stork soared triumphantly back into the sky.',
          ],
          glossary: [
            { word: 'Devotion', meaning: 'Deep loyalty, care, and unselfish dedication' },
            { word: 'Fractured', meaning: 'Broken or cracked, requiring careful healing' },
            { word: 'Triumphantly', meaning: 'With great joy, victory, and renewed strength' },
          ],
        },
      },
      {
        pageNumber: 3,
        image: tarvuz3,
        uz: {
          heading: "Minntadorlik urug'i va oltin mo'jiza",
          sentences: [
            "Bahor kelganda o'sha minnatdor laylak dehqon hovlisi ustidan uchib o'tib, uning qo'liga yaltiroq urug' tashlab ketibdi.",
            "Urug'dan ko'z qamashtiruvchi ulkan tarvuz unib chiqibdi; pishgach, uni kesishsa, ichidan charaqlagan sof oltin donalari to'kilibdi!",
            "Bu mo'jizadan xabar topgan xasis va ta'magir boy qo'shni esa hasaddan ko'zi yonib, ataylab boshqa bir laylakning oyog'iga shikast yetkazibdi.",
          ],
          glossary: [
            { word: "Ta'magir", meaning: "Har bir ishidan faqat boylik va foyda undirishni ko'zlovchi" },
            { word: 'Xasis', meaning: "Mol-dunyoga haddan tashqari hirs qo'ygan, baxil" },
            { word: 'Hasad', meaning: "O'zgalarning yutug'ini ko'ra olmaslik illati" },
          ],
        },
        ru: {
          heading: 'Воздаяние по делам и намерениям',
          sentences: [
            'Весной благодарный аист пролетел над двором спасителя и обронил на землю сияющее золотое семя.',
            'Из него вырос дивный арбуз: когда его разрезали, внутри оказались не обычные семечки, а чистые самородки и драгоценные искры!',
            'Узнав о чуде, алчный и завистливый сосед из корысти нарочно ранил другую птицу, надеясь выпросить такое же сокровище.',
          ],
          glossary: [
            { word: 'Воздаяние', meaning: 'Заслуженная награда или расплата за поступки человека' },
            { word: 'Алчный', meaning: 'Одержимый жадностью и неутолимой жаждой наживы' },
            { word: 'Корысть', meaning: 'Стремление извлечь личную выгоду из чужой беды' },
          ],
        },
        en: {
          heading: 'The Harvest of Intentions',
          sentences: [
            'When spring returned, the grateful stork circled overhead and dropped a luminous golden seed into the courtyard.',
            'From it grew an extraordinary melon; when sliced open, it brimmed not with ordinary pips, but with radiant gold and gems!',
            'Hearing of this marvel, a covetous neighbor grew consumed by envy and deliberately harmed a bird to force a similar reward.',
          ],
          glossary: [
            { word: 'Luminous', meaning: 'Full of or shedding steady, glowing light' },
            { word: 'Covetous', meaning: 'Having an intense, greedy desire for another person’s possessions' },
            { word: 'Deliberately', meaning: 'Done consciously and intentionally rather than by accident' },
          ],
        },
      },
      {
        pageNumber: 4,
        image: tarvuz4,
        uz: {
          heading: "Saxovatning abadiy barakasi",
          sentences: [
            "Yovuz niyatli qo'shniga tushgan tarvuz kesilganda, undan g'azablangan arilar uchib chiqib, uning ta'magirligiga munosib saboq beribdi.",
            "Kamtar dehqon esa topgan boyligini aslo yashirmay, mahalla ahli, yetimlar va muhtojlar bilan baham ko'ribdi.",
            "Shu tariqa pok niyat va halollik butun yurtga fayz-u baraka olib kelib, el orasida ibrat bo'lib qolibdi.",
          ],
          glossary: [
            { word: 'Niyat', meaning: "Biror amal oldidan ko'ngilda tugilgan maqsad va o'y" },
            { word: 'Saxovat', meaning: "Qo'li ochiqlik, boshqalarga chin dildan ehson qilish" },
            { word: 'Ibrat', meaning: "Boshqalar o'rnak oladigan ezgu namuna va saboq" },
          ],
        },
        ru: {
          heading: 'Вечное благословение щедрости',
          sentences: [
            'Когда же корыстный сосед разрезал доставшийся ему арбуз, оттуда вылетел рой разгневанных ос, преподав ему суровый урок.',
            'Честный же земледелец не замкнулся в богатстве, а щедро разделил дары земли со стариками, сиротами и всеми жителями селения.',
            'Так чистота помыслов и искреннее трудолюбие превратили бедный край в цветущий оазис добра и согласия.',
          ],
          glossary: [
            { word: 'Помыслы', meaning: 'Внутренние намерения, мысли и стремления человека' },
            { word: 'Оазис', meaning: 'Благодатное, цветущее место покоя и процветания' },
            { word: 'Суровый', meaning: 'Строгий, справедливый и заставляющий задуматься' },
          ],
        },
        en: {
          heading: 'The Enduring Blessing of Generosity',
          sentences: [
            'When the avaricious neighbor split open his melon, a swarm of stinging wasps erupted, delivering a stern lesson against deceit.',
            'Meanwhile, the humble farmer shared his abundance openly with elders, travelers, and children throughout the Samarkand courtyard.',
            'Thus, purity of heart and honest generosity turned a modest village into an enduring sanctuary of harmony.',
          ],
          glossary: [
            { word: 'Avaricious', meaning: 'Having extreme greed for wealth or material gain' },
            { word: 'Abundance', meaning: 'A very large quantity of something, overflowing plenty' },
            { word: 'Sanctuary', meaning: 'A peaceful place of refuge, warmth, and safety' },
          ],
        },
      },
    ],
  },

  {
    id: 'ur-toqmoq',
    difficulty: 'hard',
    ageLabel: {
      uz: '7+ yosh · Murakkab',
      ru: '7+ лет · Сложная',
      en: 'Ages 7+ · Advanced',
    },
    readMinutes: 5,
    emoji: '🪄',
    accentColor: 'indigo',
    coverImage: toqmoq1,
    title: {
      uz: "Ur, To'qmoq!",
      ru: 'Бей, дубинка!',
      en: 'Strike, Little Cudgel!',
    },
    subtitle: {
      uz: "Donishmandlik, ishonch va makkorlikka qarshi adolatning tantanasi haqida hikoyat.",
      ru: 'Классическая сказка о мудрости, доверчивости и торжестве справедливости над коварством.',
      en: 'A classic Uzbek tale of sagacity, trust betrayed, and wisdom restoring justice.',
    },
    moral: {
      uz: "Birovning haqqiga xiyonat qilish hech qachon yaxshilik bilan tugamaydi; adolat va zakovat hamisha g'olib chiqadi.",
      ru: 'Присвоение чужого добра и обман не приносят счастья; правда и мудрость всегда восторжествуют.',
      en: 'Deception and theft never prevail; wisdom and justice always restore what is right.',
    },
    pages: [
      {
        pageNumber: 1,
        image: toqmoq1,
        uz: {
          heading: 'Daryo bo‘yidagi mo‘jizaviy hadya',
          sentences: [
            "Zilol daryo sohilida yashovchi keksa hunarmand chol bir kuni suvga tushib ketgan sehrli qushni qutqarib qolibdi.",
            "Qush minnatdorlik ramzi sifatida unga «Ochil, dasturxon!» deyilganda turli noz-ne'matlar muhayyo qiluvchi zarrin dasturxon hadya etibdi.",
            "Chol bu tuhfadan ko'p shodlanib, uni uyidagilarni va yo'lovchilarni to'ydirish uchun asrab qo'yibdi.",
          ],
          glossary: [
            { word: 'Hunarmand', meaning: "Qo'l mehnati bilan nafis buyumlar yasovchi usta" },
            { word: 'Hadya', meaning: "Hurmat va minnatdorlik yuzasidan berilgan qimmatli sovg'a" },
            { word: 'Muhayyo', meaning: "Darhol tayyor va hozir qilingan holat" },
          ],
        },
        ru: {
          heading: 'Чудесный дар у бирюзовой реки',
          sentences: [
            'Почтенный старый ремесленник, живший у прозрачной реки, спас однажды из водоворота волшебную лучезарную птицу.',
            'В знак признательности птица вручила ему узорчатую золотую скатерть-самобранку, исполняющую желание накормить каждого гостя.',
            'Старец принял дивный дар со смирением, решив использовать его во благо своей семьи и утомлённых путников.',
          ],
          glossary: [
            { word: 'Признательность', meaning: 'Глубокое чувство благодарности за оказанное добро' },
            { word: 'Смирение', meaning: 'Спокойное, скромное принятие без гордыни' },
            { word: 'Лучезарная', meaning: 'Сияющая чистым, ослепительным светом' },
          ],
        },
        en: {
          heading: 'The Luminous Gift by the River',
          sentences: [
            'Beside a shimmering turquoise river, an elderly artisan rescued an enchanted radiant bird caught in the rushing current.',
            'In deep gratitude, the creature bestowed upon him an embroidered golden tablecloth capable of summoning a royal banquet upon command.',
            'With quiet humility, the craftsman vowed to use this marvel to nourish both his household and weary travelers.',
          ],
          glossary: [
            { word: 'Artisan', meaning: 'A skilled craftsperson who creates fine things by hand' },
            { word: 'Bestowed', meaning: 'Conferred or presented as an honor or noble gift' },
            { word: 'Humility', meaning: 'A modest view of one’s importance, free from arrogance' },
          ],
        },
      },
      {
        pageNumber: 2,
        image: toqmoq2,
        uz: {
          heading: 'Karvonsaroydagi makkorlik va xiyonat',
          sentences: [
            "Safar chog'ida chol tunash uchun hashamatli karvonsaroyga qo'nib, mehmonnavoz ko'ringan saroybonga sirini ishonib aytib qo'yibdi.",
            "Tunda hamma uyquga ketgach, makkor saroybon zarrin dasturxonni o'g'irlab, o'rniga oddiy matoni almashtirib qo'yibdi.",
            "Tongda uyiga qaytgan chol esa aldanib qolganini anglab, chuqur iztirobga tushibdi.",
          ],
          glossary: [
            { word: 'Karvonsaroy', meaning: "Qadimda savdogarlar va yo'lovchilar tunaydigan mehmonxona" },
            { word: 'Makkor', meaning: "Hiyla-nayrang bilan boshqalarni aldaydigan kishi" },
            { word: 'Iztirob', meaning: "Kuchli ruhiy qayg'u, alam va tashvish" },
          ],
        },
        ru: {
          heading: 'Коварство в караван-сарае',
          sentences: [
            'Во время путешествия доверчивый старец остановился на ночлег в караван-сарае и простодушно поведал хозяину о чудесном даре.',
            'Глубокой ночью, когда фонари погасли, вероломный трактирщик подменил волшебную скатерть обыкновенным вышитым полотном.',
            'Лишь вернувшись домой, старец обнаружил подлог и ощутил горечь от обманутого доверия.',
          ],
          glossary: [
            { word: 'Вероломный', meaning: 'Предательски нарушающий данное слово и доверие' },
            { word: 'Подлог', meaning: 'Тайная подмена или мошеннический обман' },
            { word: 'Простодушно', meaning: 'Наивно, искренне, не ожидая хитрости от других' },
          ],
        },
        en: {
          heading: 'Duplicity in the Caravanserai',
          sentences: [
            'During a journey, the trusting elder lodged at a lantern-lit caravanserai and innocently confided the secret to the host.',
            'Under cover of twilight, the deceitful innkeeper stealthily swapped the enchanted golden cloth for an ordinary woven fabric.',
            'Upon returning home, the craftsman discovered the betrayal and felt deep sorrow over such broken trust.',
          ],
          glossary: [
            { word: 'Duplicity', meaning: 'Deceitfulness; double-dealing in speech or conduct' },
            { word: 'Confided', meaning: 'Shared a private matter out of trust' },
            { word: 'Stealthily', meaning: 'Done quietly and secretly to avoid notice' },
          ],
        },
      },
      {
        pageNumber: 3,
        image: toqmoq3,
        uz: {
          heading: "Zakovatli eshakcha va sehrli to'qmoq",
          sentences: [
            "Chol yana sehrli qush huzuriga boribdi; bu safar unga «Oltin soch!» deganida tillo tanga beruvchi eshak va naqshli sehrli to'qmoq berilibdi.",
            "Saroybon yana hiyla ishlatmoqchi bo'lganida, chol «Ur, to'qmoq!» deya buyruq beribdi va to'qmoq firibgarning yo'lini to'sibdi.",
            "Qo'rquvga tushgan ayyor saroybon darhol tavba qilib, o'g'irlagan barcha omonatlarni egasiga qaytarib beribdi.",
          ],
          glossary: [
            { word: 'Zakovat', meaning: "Tez fahmlash, aql-idrok va tadbirkorlik qudrati" },
            { word: 'Firibgar', meaning: "Aldov yo'li bilan birovning mulkini o'zlashtiruvchi" },
            { word: 'Omonat', meaning: "Ishonib topshirilgan va saqlanishi shart bo'lgan narsa" },
          ],
        },
        ru: {
          heading: 'Справедливый урок волшебной дубинки',
          sentences: [
            'Старец вновь обратился к волшебной птице и получил верного ослика, осыпающего золотом, а также резную дубинку-защитницу.',
            'Когда жадный хозяин вновь попытался совершить кражу, старик произнёс заветное слово — и дубинка стремительно остановила злоумышленника.',
            'Осознав свою вину, раскаявшийся обманщик немедленно вернул похищенную скатерть и все чужие ценности.',
          ],
          glossary: [
            { word: 'Злоумышленник', meaning: 'Тот, кто замышляет и совершает дурной поступок' },
            { word: 'Заветное', meaning: 'Особенно важное, тайное и хранимое в сердце' },
            { word: 'Раскаяние', meaning: 'Осознание своей ошибки и искреннее сожаление' },
          ],
        },
        en: {
          heading: 'Wisdom and the Enchanted Cudgel',
          sentences: [
            'Seeking counsel once more, the elder received a loyal little donkey and a carved wooden cudgel glowing with justice.',
            'When the scheming innkeeper attempted another theft, the elder spoke the command, and the spinning cudgel swiftly halted him.',
            'Humbled by the consequence of his greed, the repentant host immediately restored the stolen tablecloth to its rightful owner.',
          ],
          glossary: [
            { word: 'Counsel', meaning: 'Wise advice or guidance given after careful thought' },
            { word: 'Repentant', meaning: 'Feeling sincere regret and remorse for wrongdoing' },
            { word: 'Restored', meaning: 'Returned something lost or stolen to its original condition or owner' },
          ],
        },
      },
      {
        pageNumber: 4,
        image: toqmoq4,
        uz: {
          heading: 'Adolat va saxovat ziyofati',
          sentences: [
            "Adolat qaror topgach, dono chol shahardagi keng maydonga borib, sehrli dasturxonni xalq oldida yozibdi.",
            "U barcha qariyalar, ustalar va bolajonlarni teng ko'rib, saxovatpeshalik bilan katta ziyofat uyushtiribdi.",
            "Adolat va ezgulik qaror topgan bu yurtda halollik hamisha qadrlanadigan an'anaga aylanibdi.",
          ],
          glossary: [
            { word: 'Adolat', meaning: "Haqiqat va tenglikka asoslangan odil hukm va tartib" },
            { word: 'Saxovatpesha', meaning: "Qo'li ochiq, boshqalarga yaxshilik qilishni odat qilgan" },
            { word: "An'ana", meaning: "Avloddan-avlodga o'tib kelayotgan ezgu odat" },
          ],
        },
        ru: {
          heading: 'Пир справедливости на площади',
          sentences: [
            'Восстановив справедливость, мудрый ремесленник вышел на оживлённую площадь Самарканда и расстелил волшебную скатерть.',
            'Он радушно пригласил к общему столу почтенных аксакалов, соседей и детей, щедро делясь изобилием со всеми.',
            'С тех пор честность, великодушие и взаимопомощь стали незыблемой традицией всего края.',
          ],
          glossary: [
            { word: 'Радушно', meaning: 'С сердечным гостеприимством, теплом и открытой душой' },
            { word: 'Изобилие', meaning: 'Богатство, достаток и щедрый избыток благ' },
            { word: 'Незыблемый', meaning: 'Прочный, постоянный, непоколебимый во времени' },
          ],
        },
        en: {
          heading: 'The Banquet of Righteousness',
          sentences: [
            'With justice upheld, the wise artisan entered the sunlit Samarkand square and spread the radiant tablecloth before the community.',
            'He warmly invited elders, merchants, and children alike to partake in a magnificent feast of harmony and goodwill.',
            'From that day forth, integrity and open-hearted hospitality remained cherished virtues across the entire land.',
          ],
          glossary: [
            { word: 'Righteousness', meaning: 'Morally upright, fair, and honorable conduct' },
            { word: 'Integrity', meaning: 'Strict adherence to honesty and strong moral principles' },
            { word: 'Virtues', meaning: 'Admirable traits showing high moral standards' },
          ],
        },
      },
    ],
  },

  {
    id: 'susambil',
    difficulty: 'hard',
    ageLabel: {
      uz: '7+ yosh · Murakkab',
      ru: '7+ лет · Сложная',
      en: 'Ages 7+ · Advanced',
    },
    readMinutes: 5,
    emoji: '🏔️',
    accentColor: 'violet',
    coverImage: susambil1,
    title: {
      uz: 'Susambil',
      ru: 'Сусамбиль',
      en: 'The Land of Susambil',
    },
    subtitle: {
      uz: "Jasorat, hamjihatlik va ozod, farovon yurt sari mashaqqatli sayohat dostoni.",
      ru: 'Эпическая сказка о мужестве, сплочённости и поиске свободной, благодатной земли.',
      en: 'An inspiring folk saga of courage, solidarity, and founding a peaceful sanctuary.',
    },
    moral: {
      uz: "Adolatsizlikka bosh egmay, hamjihatlik va tadbirkorlik bilan harakat qilgan do'stlar albatta farovon manzilga yetadilar.",
      ru: 'Сплочённость, смекалка и отвага позволяют преодолеть любые преграды на пути к свободе и миру.',
      en: 'When companions unite with courage and ingenuity, no obstacle can bar the road to freedom and peace.',
    },
    pages: [
      {
        pageNumber: 1,
        image: susambil1,
        uz: {
          heading: "Ozodlik sari yo'lga chiqqan do'stlar",
          sentences: [
            "Og'ir mehnat va adolatsizlikdan bezor bo'lgan dono Eshak, baquvvat Ho'kiz va mag'rur Xo'roz birlashib, o'zga farovon yurt izlashga ahd qilishibdi.",
            "Ular ko'm-ko'k yaylovlari, zilol buloqlari va tinch hayoti bilan mashhur afsonaviy Susambil o'lkasi sari safarga otlanishibdi.",
            "Tog' so'qmoqlari bo'ylab yurarkan, har biri o'zining sadoqati va qat'iyati bilan hamrohlariga ruhiy madad berar ekan.",
          ],
          glossary: [
            { word: 'Farovon', meaning: "Tinch, to'kin-sochin va baxtli hayot hukmron bo'lgan" },
            { word: "Qat'iyat", meaning: "Tanlangan maqsaddan ortga chekinmaslik irodasi" },
            { word: 'Madad', meaning: "Qiyin damda ko'rsatilgan qo'llab-quvvatlash va yordam" },
          ],
        },
        ru: {
          heading: 'Путь к свободной земле',
          sentences: [
            'Устав от тяжёлого гнёта и несправедливости, рассудительный Осёл, могучий Вол и отважный Петух решили отправиться на поиски новой жизни.',
            'Их целью стала легендарная страна Сусамбиль — цветущий край чистых родников, изумрудных лугов и полного согласия.',
            'Шагая по горной тропе на рассвете, путники поддерживали друг друга несокрушимой верностью и твёрдостью духа.',
          ],
          glossary: [
            { word: 'Гнёт', meaning: 'Тяжёлое притеснение, несправедливая власть' },
            { word: 'Согласие', meaning: 'Дружелюбие, мир и единение мнений' },
            { word: 'Несокрушимый', meaning: 'Чрезвычайно крепкий, который невозможно сломить' },
          ],
        },
        en: {
          heading: 'Embarking Toward Freedom',
          sentences: [
            'Weary of unfair hardship, a perceptive Donkey, a stalwart Ox, and a proud Rooster united to seek a fairer destiny.',
            'They set out toward the fabled valley of Susambil, whispered of as a tranquil realm of emerald pastures and crystal springs.',
            'As dawn painted the mountain trail, each companion bolstered the others with quiet loyalty and unshakeable resolve.',
          ],
          glossary: [
            { word: 'Stalwart', meaning: 'Loyal, reliable, and physically or morally strong' },
            { word: 'Tranquil', meaning: 'Free from disturbance; calm and peaceful' },
            { word: 'Resolve', meaning: 'Firm determination to achieve a chosen purpose' },
          ],
        },
      },
      {
        pageNumber: 2,
        image: susambil2,
        uz: {
          heading: "Tun qo'ynidagi tadbirkorlik va jasorat",
          sentences: [
            "Tungi tog' dovonida ular ochko'z bo'rilar to'dasiga duch kelishibdi, biroq qo'rquvga aslo bo'ysunmabdi.",
            "Do'stlar zukkolik bilan baland qoyaga chiqib, kuchli ovoz va haybat bilan dushmanni sarosimaga solib qo'yishibdi.",
            "Qo'rqqan bo'rilar ularning hamjihatligi oldida ojiz qolib, quyuq o'rmon ichiga qochib ketishibdi.",
          ],
          glossary: [
            { word: 'Tadbirkorlik', meaning: "Qiyin vaziyatda oqilona va chaqqon yechim topish mahorati" },
            { word: 'Zukkolik', meaning: "O'tkir zehn va ziyraklik bilan ish tutish" },
            { word: 'Sarosima', meaning: "Kutilmagan vahima va esankirab qolish holati" },
          ],
        },
        ru: {
          heading: 'Смекалка и отвага под звёздным небом',
          sentences: [
            'На горном перевале под лунным светом друзья столкнулись со стаей волков, но не поддались панике.',
            'Проявив находчивость, храбрецы взошли на высокий уступ и дружным кличем обратили непрошеных врагов в бегство.',
            'Перед лицом их слаженного единства хищники растерялись и поспешно скрылись в далёкой хвойной чаще.',
          ],
          glossary: [
            { word: 'Находчивость', meaning: 'Умение быстро сообразить и найти выход из трудной ситуации' },
            { word: 'Уступ', meaning: 'Выступающая плоская площадка на скале или склоне' },
            { word: 'Слаженное', meaning: 'Согласованное, чёткое и дружное взаимодействие' },
          ],
        },
        en: {
          heading: 'Ingenuity Under the Crescent Moon',
          sentences: [
            'At a moonlit mountain pass, a pack of prowling wolves blocked their path, yet the companions refused to surrender to fear.',
            'With swift ingenuity, they climbed a rocky ridge and unleashed a unified chorus so bold it startled the intruders.',
            'Confronted by such fearless solidarity, the bewildered wolves retreated swiftly into the distant pine forest.',
          ],
          glossary: [
            { word: 'Ingenuity', meaning: 'Cleverness, originality, and inventive problem-solving' },
            { word: 'Solidarity', meaning: 'Unity of feeling and action among individuals with a common goal' },
            { word: 'Bewildered', meaning: 'Confused and perplexed by something unexpected' },
          ],
        },
      },
      {
        pageNumber: 3,
        image: susambil3,
        uz: {
          heading: "Asalarilarning birdamlik qo'shini",
          sentences: [
            "Yo'l davomida ularga zahmatkash asalarilar galasi ham qo'shilib, Susambil yo'lini birgalikda himoya qilishga so'z berishibdi.",
            "Kichkina asalarilar va yirik hayvonlar o'rtasidagi bu ittifoq haqiqiy birdamlikning yorqin timsoliga aylanibdi.",
            "Sharsharalar oqib turgan zumrad daradan o'tarkan, ularning qalbida yorug' kelajakka ishonch yanada mustahkamlanibdi.",
          ],
          glossary: [
            { word: 'Zahmatkash', meaning: "Tinchimay halol mehnat qiluvchi, mehnatsevar" },
            { word: 'Ittifoq', meaning: "Umumiy ezgu maqsad yo'lida tuzilgan do'stona birlik" },
            { word: 'Timsol', meaning: "Biror olijanob g'oyaning ko'zga ko'ringan ramzi" },
          ],
        },
        ru: {
          heading: 'Великий союз с трудолюбивыми пчёлами',
          sentences: [
            'Вскоре к отважным путникам примкнул рой трудолюбивых золотых пчёл, поклявшихся вместе охранять мирный путь.',
            'Этот удивительный союз маленьких тружениц и сильных зверей стал истинным символом взаимовыручки.',
            'Преодолев изумрудное ущелье с серебряными водопадами, друзья обрели непоколебимую веру в светлое будущее.',
          ],
          glossary: [
            { word: 'Примкнул', meaning: 'Присоединился к группе единомышленников' },
            { word: 'Взаимовыручка', meaning: 'Готовность немедленно прийти на помощь друг другу' },
            { word: 'Ущелье', meaning: 'Узкая и глубокая горная долина с крутыми склонами' },
          ],
        },
        en: {
          heading: 'The Alliance of the Golden Bees',
          sentences: [
            'Along the sunlit pass, an industrious swarm of golden bees joined their fellowship, pledging to guard the valley together.',
            'This alliance between tiny pollinators and mighty animals became a luminous emblem of mutual respect.',
            'Marching past cascading waterfalls and blossoming cliffs, their faith in a peaceful tomorrow grew stronger.',
          ],
          glossary: [
            { word: 'Industrious', meaning: 'Diligent, energetic, and consistently hard-working' },
            { word: 'Fellowship', meaning: 'Friendly association with people who share similar aims' },
            { word: 'Emblem', meaning: 'A distinct symbol representing a noble quality or ideal' },
          ],
        },
      },
      {
        pageNumber: 4,
        image: susambil4,
        uz: {
          heading: "Orzu qilingan Susambil diyori",
          sentences: [
            "Nihoyat, do'stlar kamalak sharsharalari va mevali bog'lari bilan bezangan muhtasham Susambil vodiysiga kirib kelishibdi.",
            "Bu yerda hech kim birovga zulm qilmas, barcha o'z mehnati rohatini ko'rib, tinchlik va ahillikda umr kechirar ekan.",
            "Eshak, Ho'kiz, Xo'roz va asalarilar hamisha hamjihatlikda yashab, kelajak avlodlarga ozodlik va do'stlik darsini qoldirishibdi.",
          ],
          glossary: [
            { word: 'Muhtasham', meaning: "Hasamati va go'zalligi bilan hayratga soluvchi" },
            { word: 'Zulm', meaning: "Adolatsizlik va kuch ishlatib ozor berish" },
            { word: 'Avlod', meaning: "Kelajakda yashovchi yosh nasllar" },
          ],
        },
        ru: {
          heading: 'Обретённая страна Сусамбиль',
          sentences: [
            'Наконец, странники вступили в благословенную долину Сусамбиль с радужными водопадами и плодородными садами.',
            'Здесь никто не знал несправедливости: каждый трудился в радость, наслаждаясь плодами мира и уважения.',
            'Осёл, Вол, Петух и золотые пчёлы основали гармоничный дом, оставив потомкам мудрый завет о силе единства.',
          ],
          glossary: [
            { word: 'Благословенная', meaning: 'Изобилующая счастьем, покоем и природной красотой' },
            { word: 'Плодородный', meaning: 'Способный приносить богатый и щедрый урожай' },
            { word: 'Завет', meaning: 'Мудрое наставление, передаваемое будущим поколениям' },
          ],
        },
        en: {
          heading: 'The Sanctuary of Susambil',
          sentences: [
            'At long last, the companions arrived in the breathtaking valley of Susambil, graced by rainbow waterfalls and blossoming orchards.',
            'Here, oppression was unknown; every creature flourished through honest labor, mutual care, and shared prosperity.',
            'United in peace, the Donkey, Ox, Rooster, and Bees built a timeless legacy celebrating courage and friendship.',
          ],
          glossary: [
            { word: 'Oppression', meaning: 'Prolonged cruel or unjust treatment or exercise of authority' },
            { word: 'Prosperity', meaning: 'A state of flourishing well-being, health, and success' },
            { word: 'Legacy', meaning: 'Something valuable handed down from the past to future generations' },
          ],
        },
      },
    ],
  },
];
