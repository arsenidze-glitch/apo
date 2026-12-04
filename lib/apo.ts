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

export const money = (price: number) => `${new Intl.NumberFormat('uk-UA').format(price)} ₴`
