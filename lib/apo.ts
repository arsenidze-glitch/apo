export const categories = [
  { id: 'medicine', name: 'Лікарські засоби', short: 'Ліки' },
  { id: 'vitamins', name: 'Вітаміни та БАДи', short: 'Вітаміни та БАДи' },
  { id: 'care', name: 'Краса та догляд', short: 'Краса та догляд' },
  { id: 'family', name: 'Мама та малюк', short: 'Мама та малюк' },
  { id: 'devices', name: 'Медична техніка', short: 'Медична техніка' },
  { id: 'supplies', name: 'Медичні вироби', short: 'Медичні вироби' },
] as const

export type Product = { id: string; name: string; category: string; brand: string; type: string; art: number; badge?: string; old?: number; variants: { label: string; price: number }[]; description: string }

export const products: Product[] = [
  { id: 'vitamin-d3', name: 'Вітамін D3 Daily', category: 'vitamins', brand: 'Daily Care', type: 'Капсули', art: 0, badge: 'Популярне', old: 345, variants: [{label: '30 капсул', price: 289}, {label: '60 капсул', price: 449}, {label: '90 капсул', price: 589}], description: 'Вітамінна добавка у форматі капсул. Виберіть розмір упаковки, щоб переглянути відповідну ціну.' },
  { id: 'pressure-monitor', name: 'Тонометр автоматичний Home', category: 'devices', brand: 'Med Home', type: 'Пристрій', art: 1, variants: [{label: 'Стандартна манжета', price: 1499}, {label: 'Велика манжета', price: 1649}], description: 'Автоматичний тонометр для домашнього використання з цифровим дисплеєм і плечовою манжетою.' },
  { id: 'sun-fluid', name: 'Сонцезахисний флюїд SPF 50', category: 'care', brand: 'Derma Line', type: 'Флюїд', art: 2, badge: 'Новинка', variants: [{label: '40 мл', price: 549}, {label: '75 мл', price: 729}], description: 'Легкий флюїд для обличчя. Формат туби зручно брати із собою.' },
  { id: 'baby-cream', name: 'Дитячий захисний крем', category: 'family', brand: 'Daily Care', type: 'Крем', art: 3, variants: [{label: '50 мл', price: 235}, {label: '100 мл', price: 369}], description: 'Крем для щоденного догляду за шкірою. Доступний у двох об’ємах.' },
  { id: 'saline', name: 'Сольовий спрей для носа', category: 'medicine', brand: 'Daily Care', type: 'Спрей', art: 4, variants: [{label: '30 мл', price: 165}, {label: '50 мл', price: 220}], description: 'Зразок оформлення товару у форматі спрею.' },
  { id: 'first-aid', name: 'Набір пластирів для аптечки', category: 'supplies', brand: 'Med Home', type: 'Пластир', art: 5, variants: [{label: '10 шт.', price: 79}, {label: '20 шт.', price: 129}], description: 'Набір пластирів різних розмірів у компактній упаковці.' },
]

const demo: [string, string, string, string, string, number, string, number, string, number, string][] = [
  ['nasal-mist','Спрей для носа Soft','medicine','Daily Care','Спрей',6,'30 мл',155,'50 мл',209,'Флакон із насадкою та захисним ковпачком.'],
  ['throat-mist','Спрей для горла Aqua','medicine','Daily Care','Спрей',12,'25 мл',195,'40 мл',285,'Компактний флакон із подовженою насадкою.'],
  ['nasal-mist-mini','Спрей для носа Mini','medicine','Med Home','Спрей',6,'15 мл',122,'30 мл',176,'Дорожній формат у флаконі з ковпачком.'],
  ['throat-mist-family','Спрей для горла Family','medicine','Daily Care','Спрей',12,'30 мл',225,'60 мл',339,'Два формати упаковки для порівняння в каталозі.'],
  ['vitamin-c','Вітамін C Daily','vitamins','Daily Care','Капсули',7,'30 капсул',249,'60 капсул',399,'Капсули у флаконі з кришкою, що закручується.'],
  ['magnesium','Магній Daily Balance','vitamins','Daily Care','Капсули',13,'30 капсул',319,'60 капсул',469,'Компактний флакон для зберігання в домашній аптечці.'],
  ['vitamin-b','Вітамін B Complex','vitamins','Derma Line','Капсули',7,'30 капсул',269,'90 капсул',585,'Упаковки з різною кількістю капсул.'],
  ['zinc','Цинк Daily','vitamins','Daily Care','Капсули',13,'30 капсул',219,'60 капсул',349,'Демонстраційний флакон із зеленою етикеткою.'],
  ['face-cleanser','Гель для вмивання Gentle','care','Derma Line','Гель',8,'120 мл',305,'250 мл',449,'Гель для очищення обличчя у флаконі з дозатором.'],
  ['hydrating-lotion','Зволожувальний лосьйон Soft','care','Derma Line','Лосьйон',14,'150 мл',365,'300 мл',519,'Лосьйон для тіла у флаконі з відкидною кришкою.'],
  ['hand-wash','Гель для миття рук Daily','care','Daily Care','Гель',8,'250 мл',195,'500 мл',299,'Гель із помповим дозатором для ванної кімнати.'],
  ['body-milk','Молочко для тіла Calm','care','Derma Line','Лосьйон',14,'200 мл',379,'400 мл',579,'Легке молочко в стандартному та сімейному об’ємах.'],
  ['baby-balm','Дитячий бальзам Soft','family','Daily Care','Бальзам',9,'40 мл',249,'80 мл',369,'Дитячий бальзам у м’якій тубі.'],
  ['baby-wipes','Дитячі вологі серветки Mini','family','Daily Care','Серветки',15,'20 шт.',89,'60 шт.',149,'М’яка упаковка з клапаном, що закривається.'],
  ['baby-body-cream','Дитячий крем для тіла Calm','family','Derma Line','Крем',9,'60 мл',279,'120 мл',459,'Дитячий крем у тубі з відкидною кришкою.'],
  ['baby-wipes-family','Дитячі вологі серветки Family','family','Daily Care','Серветки',15,'60 шт.',159,'120 шт.',269,'Великий набір серветок у компактній упаковці.'],
  ['digital-thermometer','Термометр цифровий Quick','devices','Med Home','Пристрій',10,'Стандарт',229,'З футляром',299,'Цифровий екран і просте керування однією кнопкою.'],
  ['oximeter','Пульсоксиметр Pocket','devices','Med Home','Пристрій',16,'Стандарт',699,'З чохлом',849,'Компактний пальцевий пристрій із цифровим дисплеєм.'],
  ['digital-thermometer-mini','Термометр цифровий Mini','devices','Med Home','Пристрій',10,'Стандарт',209,'З футляром',275,'Дорожній формат із невеликим корпусом.'],
  ['oximeter-plus','Пульсоксиметр Pocket Plus','devices','Med Home','Пристрій',16,'З батарейками',799,'Дорожній набір',949,'Демонстраційні варіанти комплектації.'],
  ['sterile-gauze','Марлевий бинт для аптечки','supplies','Med Home','Бинт',11,'5 м × 7 см',35,'7 м × 14 см',59,'Марлевий рулон в індивідуальній упаковці.'],
  ['sport-tape','Кінезіологічна стрічка Flex','supplies','Med Home','Тейп',17,'5 см × 5 м',195,'Два рулони',350,'Рулон еластичної стрічки з паперовою підкладкою.'],
  ['gauze-family','Марлеві серветки Compact','supplies','Med Home','Серветки',11,'5 шт.',49,'10 шт.',79,'Компактна упаковка марлевих серветок для аптечки.'],
  ['sport-tape-mini','Кінезіологічна стрічка Mini','supplies','Med Home','Тейп',17,'2,5 см × 5 м',159,'Два рулони',285,'Вузький рулон стрічки в індивідуальній коробці.'],
]

export const demoProducts: Product[] = demo.map(([id, name, category, brand, type, art, first, price, second, secondPrice, description], i) => ({
  id, name, category, brand, type, art, description,
  badge: i % 7 === 0 ? 'Новинка' : i % 7 === 1 ? 'Хіт' : i % 7 === 2 ? 'Акція' : undefined,
  old: i % 7 === 2 ? price + 75 : undefined,
  variants: [{ label: first, price }, { label: second, price: secondPrice }],
}))
products.push(...demoProducts)

export const brands = [
  { id: 'daily-care', name: 'Daily Care', description: 'Товари для щоденної турботи: вітаміни, засоби догляду та товари для родини.' },
  { id: 'derma-line', name: 'Derma Line', description: 'Засоби догляду за обличчям і тілом у різних форматах.' },
  { id: 'med-home', name: 'Med Home', description: 'Демонстраційна добірка техніки та медичних виробів для домашньої аптечки.' },
] as const

export const collections = [
  { id: 'hits', name: 'Хіти продажу', description: 'Популярні позиції демонстраційної вітрини.' },
  { id: 'new', name: 'Новинки', description: 'Нові позиції демонстраційної вітрини.' },
  { id: 'sale', name: 'Акційні товари', description: 'Товари зі зразками акційних цін.' },
] as const
export const collectionProducts = (id: string) => products.filter((p, i) => id === 'sale' ? p.old : id === 'new' ? p.badge === 'Новинка' : i < 2 || p.badge === 'Хіт')
export const categoryPath = (id: string) => `/category/${id}`
export const brandPath = (id: string) => `/brand/${id}`
export const productPath = (id: string) => `/product/${id}`
export const imagePath = (art: number) => `/products/${art}.webp`
export const inStock = (product: Product, variant = 0) => !((product.id === 'sport-tape-mini' && variant === 0) || (product.id === 'oximeter-plus' && variant === 1))
export const money = (price: number) => `${new Intl.NumberFormat('uk-UA').format(price)} ₴`
