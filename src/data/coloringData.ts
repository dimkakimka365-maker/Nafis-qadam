export interface ColorSwatch {
  id: string;
  name: string;
  hex: string;
  borderHex: string;
}

export const COLORING_PALETTE: ColorSwatch[] = [
  { id: 'red', name: 'Qizil', hex: '#EF4444', borderHex: '#B91C1C' },
  { id: 'orange', name: "Töq sariq", hex: '#F97316', borderHex: '#C2410C' },
  { id: 'amber', name: 'Oltin', hex: '#F59E0B', borderHex: '#B45309' },
  { id: 'yellow', name: 'Sariq', hex: '#FDE047', borderHex: '#CA8A04' },
  { id: 'lime', name: 'Oç yaşil', hex: '#84CC16', borderHex: '#4D7C0F' },
  { id: 'green', name: 'Yaşil', hex: '#22C55E', borderHex: '#15803D' },
  { id: 'teal', name: 'Feruza', hex: '#14B8A6', borderHex: '#0F766E' },
  { id: 'sky', name: 'Havorang', hex: '#38BDF8', borderHex: '#0284C7' },
  { id: 'blue', name: "Kök", hex: '#2563EB', borderHex: '#1D4ED8' },
  { id: 'purple', name: 'Binafşa', hex: '#8B5CF6', borderHex: '#6D28D9' },
  { id: 'pink', name: 'Puşti', hex: '#EC4899', borderHex: '#BE185D' },
  { id: 'light_pink', name: 'Oç puşti', hex: '#F9A8D4', borderHex: '#DB2777' },
  { id: 'brown', name: 'Jigarrang', hex: '#92400E', borderHex: '#78350F' },
  { id: 'peach', name: 'Şaftoli', hex: '#FDBA74', borderHex: '#EA580C' },
  { id: 'gray', name: 'Kulrang', hex: '#94A3B8', borderHex: '#475569' },
  { id: 'dark', name: 'Qora', hex: '#334155', borderHex: '#0F172A' },
];

export type SvgShapeElement =
  | { type: 'path'; d: string }
  | { type: 'rect'; x: number; y: number; width: number; height: number; rx?: number }
  | { type: 'circle'; cx: number; cy: number; r: number }
  | { type: 'ellipse'; cx: number; cy: number; rx: number; ry: number }
  | { type: 'polygon'; points: string };

export interface ColoringRegion {
  id: string;
  label: string;
  shape: SvgShapeElement;
}

export interface ColoringDetailLine {
  shape: SvgShapeElement;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}

export type ColoringCategoryId = 'nature' | 'animals' | 'transport' | 'home_treats';

export interface ColoringCategoryMeta {
  id: ColoringCategoryId | 'all';
  title: string;
  emoji: string;
}

export const COLORING_CATEGORIES: ColoringCategoryMeta[] = [
  { id: 'all', title: 'Barçasi', emoji: '🖼️' },
  { id: 'nature', title: 'Tabiat', emoji: '🌸' },
  { id: 'animals', title: 'Jonivorlar', emoji: '🦋' },
  { id: 'transport', title: 'Transport', emoji: '🚗' },
  { id: 'home_treats', title: 'Uy', emoji: '🏠' },
];

export interface ColoringTemplate {
  id: string;
  order: number;
  title: string;
  emoji: string;
  categoryId: ColoringCategoryId;
  category: string;
  difficulty: 'Oson' | 'Örtacha';
  voiceIntro: string;
  regions: ColoringRegion[];
  details?: ColoringDetailLine[];
}

export const COLORING_TEMPLATES: ColoringTemplate[] = [
  // 1. TABIAT
  {
    id: 'flower',
    order: 1,
    title: 'Quvnoq Gul',
    emoji: '🌸',
    categoryId: 'nature',
    category: 'Tabiat',
    difficulty: 'Oson',
    voiceIntro: "Birinçi rasm: Quvnoq gul! Qölingiz bilan gulbarglarni çiroyli ranglarga böyang!",
    regions: [
      { id: 'stem', label: 'Poya', shape: { type: 'rect', x: 194, y: 145, width: 12, height: 95, rx: 6 } },
      {
        id: 'leaf_left',
        label: 'Çap barg',
        shape: { type: 'path', d: 'M194 202 C152 174 128 196 146 218 C162 234 188 220 194 212 Z' },
      },
      {
        id: 'leaf_right',
        label: "Öng barg",
        shape: { type: 'path', d: 'M206 194 C248 166 272 188 254 210 C238 226 212 212 206 204 Z' },
      },
      { id: 'pot_rim', label: 'Tuvak çeti', shape: { type: 'rect', x: 142, y: 234, width: 116, height: 20, rx: 6 } },
      { id: 'pot_body', label: 'Tuvak', shape: { type: 'polygon', points: '154,254 246,254 234,304 166,304' } },
      { id: 'petal_1', label: '1-gulbarg', shape: { type: 'ellipse', cx: 200, cy: 64, rx: 24, ry: 32 } },
      { id: 'petal_2', label: '2-gulbarg', shape: { type: 'ellipse', cx: 244, cy: 88, rx: 30, ry: 22 } },
      { id: 'petal_3', label: '3-gulbarg', shape: { type: 'ellipse', cx: 242, cy: 136, rx: 30, ry: 22 } },
      { id: 'petal_4', label: '4-gulbarg', shape: { type: 'ellipse', cx: 200, cy: 158, rx: 24, ry: 30 } },
      { id: 'petal_5', label: '5-gulbarg', shape: { type: 'ellipse', cx: 158, cy: 136, rx: 30, ry: 22 } },
      { id: 'petal_6', label: '6-gulbarg', shape: { type: 'ellipse', cx: 156, cy: 88, rx: 30, ry: 22 } },
      { id: 'center', label: 'Gul markazi', shape: { type: 'circle', cx: 200, cy: 112, r: 30 } },
    ],
    details: [
      { shape: { type: 'circle', cx: 190, cy: 106, r: 3.5 }, fill: '#1E293B' },
      { shape: { type: 'circle', cx: 210, cy: 106, r: 3.5 }, fill: '#1E293B' },
      { shape: { type: 'path', d: 'M189 118 Q200 128 211 118' }, stroke: '#1E293B', strokeWidth: 3 },
    ],
  },
  {
    id: 'tree_apples',
    order: 2,
    title: 'Olmali Daraxt',
    emoji: '🌳',
    categoryId: 'nature',
    category: 'Tabiat',
    difficulty: 'Oson',
    voiceIntro: "Şirin olmalari bor katta daraxtni qölingiz bilan yaşil va qizil ranglarga böyang!",
    regions: [
      { id: 'sun', label: 'Quyoş', shape: { type: 'circle', cx: 334, cy: 56, r: 26 } },
      { id: 'hill', label: 'Maysazor', shape: { type: 'path', d: 'M0 264 Q200 244 400 264 L400 320 L0 320 Z' } },
      { id: 'trunk', label: 'Daraxt tanasi', shape: { type: 'path', d: 'M174 176 L226 176 L234 274 L166 274 Z' } },
      {
        id: 'crown',
        label: 'Daraxt şoxlari',
        shape: {
          type: 'path',
          d: 'M116 172 C74 172 64 114 102 92 C102 52 152 34 190 54 C214 30 266 40 278 78 C320 82 332 146 286 168 C264 186 226 184 200 180 C172 186 138 186 116 172 Z',
        },
      },
      { id: 'apple_1', label: '1-olma', shape: { type: 'circle', cx: 146, cy: 108, r: 16 } },
      { id: 'apple_2', label: '2-olma', shape: { type: 'circle', cx: 242, cy: 96, r: 16 } },
      { id: 'apple_3', label: '3-olma', shape: { type: 'circle', cx: 204, cy: 144, r: 16 } },
    ],
    details: [
      { shape: { type: 'path', d: 'M146 92 L150 84 M242 80 L246 72 M204 128 L208 120' }, stroke: '#1E293B', strokeWidth: 3 },
      { shape: { type: 'path', d: 'M188 214 L188 258 M212 200 L212 246' }, stroke: '#1E293B', strokeWidth: 3 },
    ],
  },
  {
    id: 'rainbow',
    order: 3,
    title: 'Kamalak va Bulutlar',
    emoji: '🌈',
    categoryId: 'nature',
    category: 'Tabiat',
    difficulty: 'Oson',
    voiceIntro: "Kamalakning har bir qatorini qizil, sariq, yaşil va kök ranglarga böyang!",
    regions: [
      { id: 'hill', label: 'Yaşil tepalik', shape: { type: 'path', d: 'M0 248 Q200 222 400 248 L400 320 L0 320 Z' } },
      { id: 'band_1', label: '1-kamalak çiziği', shape: { type: 'path', d: 'M54 220 A146 146 0 0 1 346 220 L326 220 A126 126 0 0 0 74 220 Z' } },
      { id: 'band_2', label: '2-kamalak çiziği', shape: { type: 'path', d: 'M74 220 A126 126 0 0 1 326 220 L306 220 A106 106 0 0 0 94 220 Z' } },
      { id: 'band_3', label: '3-kamalak çiziği', shape: { type: 'path', d: 'M94 220 A106 106 0 0 1 306 220 L286 220 A86 86 0 0 0 114 220 Z' } },
      { id: 'band_4', label: '4-kamalak çiziği', shape: { type: 'path', d: 'M114 220 A86 86 0 0 1 286 220 L266 220 A66 66 0 0 0 134 220 Z' } },
      { id: 'band_5', label: '5-kamalak çiziği', shape: { type: 'path', d: 'M134 220 A66 66 0 0 1 266 220 L246 220 A46 46 0 0 0 154 220 Z' } },
      {
        id: 'cloud_left',
        label: 'Çap bulut',
        shape: {
          type: 'path',
          d: 'M48 242 C32 242 22 228 28 216 C32 204 46 198 58 204 C66 188 90 186 100 200 C114 198 126 210 124 224 C130 232 122 242 108 242 Z',
        },
      },
      {
        id: 'cloud_right',
        label: "Öng bulut",
        shape: {
          type: 'path',
          d: 'M292 242 C276 242 266 228 272 216 C276 204 290 198 302 204 C310 188 334 186 344 200 C358 198 370 210 368 224 C374 232 366 242 352 242 Z',
        },
      },
      { id: 'sun', label: 'Quyoş', shape: { type: 'circle', cx: 200, cy: 206, r: 28 } },
    ],
  },
  // 2. JONIVORLAR
  {
    id: 'butterfly',
    order: 4,
    title: 'Kapalak',
    emoji: '🦋',
    categoryId: 'animals',
    category: 'Jonivorlar',
    difficulty: 'Oson',
    voiceIntro: "Gözal kapalak qanotlarini qölingiz bilan turli yorqin ranglarga böyang!",
    regions: [
      {
        id: 'wing_tl',
        label: 'Çap yuqori qanot',
        shape: { type: 'path', d: 'M192 140 C150 64 56 48 64 128 C68 164 134 176 190 162 Z' },
      },
      {
        id: 'wing_tr',
        label: "Öng yuqori qanot",
        shape: { type: 'path', d: 'M208 140 C250 64 344 48 336 128 C332 164 266 176 210 162 Z' },
      },
      {
        id: 'wing_bl',
        label: 'Çap pastki qanot',
        shape: { type: 'path', d: 'M190 168 C134 174 78 206 96 250 C114 282 174 262 192 198 Z' },
      },
      {
        id: 'wing_br',
        label: "Öng pastki qanot",
        shape: { type: 'path', d: 'M210 168 C266 174 322 206 304 250 C286 282 226 262 208 198 Z' },
      },
      { id: 'spot_tl', label: 'Çap naqş', shape: { type: 'circle', cx: 122, cy: 116, r: 22 } },
      { id: 'spot_tr', label: "Öng naqş", shape: { type: 'circle', cx: 278, cy: 116, r: 22 } },
      { id: 'spot_bl', label: 'Pastki çap naqş', shape: { type: 'circle', cx: 138, cy: 224, r: 16 } },
      { id: 'spot_br', label: "Pastki öng naqş", shape: { type: 'circle', cx: 262, cy: 224, r: 16 } },
      { id: 'body', label: 'Tana', shape: { type: 'ellipse', cx: 200, cy: 184, rx: 14, ry: 68 } },
      { id: 'head', label: 'Boşça', shape: { type: 'circle', cx: 200, cy: 102, r: 18 } },
    ],
    details: [
      { shape: { type: 'path', d: 'M194 86 Q178 54 162 56 M206 86 Q222 54 238 56' }, stroke: '#1E293B', strokeWidth: 3.5 },
      { shape: { type: 'circle', cx: 162, cy: 56, r: 4.5 }, fill: '#1E293B' },
      { shape: { type: 'circle', cx: 238, cy: 56, r: 4.5 }, fill: '#1E293B' },
      { shape: { type: 'circle', cx: 193, cy: 99, r: 3 }, fill: '#1E293B' },
      { shape: { type: 'circle', cx: 207, cy: 99, r: 3 }, fill: '#1E293B' },
      { shape: { type: 'path', d: 'M193 108 Q200 114 207 108' }, stroke: '#1E293B', strokeWidth: 2.5 },
    ],
  },
  {
    id: 'fish',
    order: 5,
    title: 'Baliqça',
    emoji: '🐟',
    categoryId: 'animals',
    category: 'Jonivorlar',
    difficulty: 'Oson',
    voiceIntro: "Suv ostidagi oltin baliqçani va pufakçalarni ranglang!",
    regions: [
      { id: 'sand', label: 'Qum tubi', shape: { type: 'path', d: 'M0 272 Q160 250 400 272 L400 320 L0 320 Z' } },
      {
        id: 'seaweed_1',
        label: "Suv öti",
        shape: { type: 'path', d: 'M52 276 C36 240 64 214 48 184 C66 184 82 214 66 244 C78 260 72 276 52 276 Z' },
      },
      {
        id: 'seaweed_2',
        label: "Öng suv öti",
        shape: { type: 'path', d: 'M340 278 C326 244 352 220 338 192 C356 192 368 222 354 250 C366 264 360 278 340 278 Z' },
      },
      { id: 'top_fin', label: 'Yuqori suzgiç', shape: { type: 'path', d: 'M172 108 C186 64 238 66 248 112 Z' } },
      { id: 'tail_fin', label: 'Dum', shape: { type: 'path', d: 'M286 160 L356 112 C344 152 344 176 356 212 Z' } },
      { id: 'body', label: 'Baliq tanasi', shape: { type: 'ellipse', cx: 196, cy: 162, rx: 98, ry: 60 } },
      { id: 'side_fin', label: 'Yon suzgiç', shape: { type: 'path', d: 'M180 166 C206 154 224 176 208 196 C194 206 174 188 180 166 Z' } },
      { id: 'bubble_1', label: 'Katta pufakça', shape: { type: 'circle', cx: 80, cy: 112, r: 16 } },
      { id: 'bubble_2', label: 'Pufakça', shape: { type: 'circle', cx: 64, cy: 74, r: 11 } },
      { id: 'bubble_3', label: 'Kiçik pufakça', shape: { type: 'circle', cx: 88, cy: 48, r: 8 } },
    ],
    details: [
      { shape: { type: 'path', d: 'M144 114 Q162 162 144 210' }, stroke: '#1E293B', strokeWidth: 3.5 },
      { shape: { type: 'circle', cx: 126, cy: 148, r: 6 }, fill: '#1E293B' },
      { shape: { type: 'circle', cx: 128, cy: 146, r: 2 }, fill: '#FFFFFF' },
      { shape: { type: 'path', d: 'M102 170 Q116 182 132 174' }, stroke: '#1E293B', strokeWidth: 3 },
    ],
  },
  {
    id: 'bear',
    order: 6,
    title: 'Şirin Ayiqça',
    emoji: '🧸',
    categoryId: 'animals',
    category: 'Jonivorlar',
    difficulty: 'Örtacha',
    voiceIntro: "Mehribon ayiqçani çiroyli ranglarga böyang!",
    regions: [
      { id: 'ear_left', label: 'Çap quloq', shape: { type: 'circle', cx: 138, cy: 68, r: 26 } },
      { id: 'ear_right', label: "Öng quloq", shape: { type: 'circle', cx: 262, cy: 68, r: 26 } },
      { id: 'arm_left', label: "Çap qöl", shape: { type: 'ellipse', cx: 118, cy: 204, rx: 24, ry: 44 } },
      { id: 'arm_right', label: "Öng qöl", shape: { type: 'ellipse', cx: 282, cy: 204, rx: 24, ry: 44 } },
      { id: 'body', label: 'Tana', shape: { type: 'ellipse', cx: 200, cy: 224, rx: 68, ry: 66 } },
      { id: 'belly', label: 'Qorinça', shape: { type: 'ellipse', cx: 200, cy: 230, rx: 42, ry: 44 } },
      { id: 'foot_left', label: 'Çap oyoq', shape: { type: 'ellipse', cx: 148, cy: 284, rx: 28, ry: 20 } },
      { id: 'foot_right', label: "Öng oyoq", shape: { type: 'ellipse', cx: 252, cy: 284, rx: 28, ry: 20 } },
      { id: 'head', label: 'Boşça', shape: { type: 'circle', cx: 200, cy: 118, r: 58 } },
      { id: 'muzzle', label: 'Tumşuqça', shape: { type: 'ellipse', cx: 200, cy: 134, rx: 26, ry: 20 } },
      { id: 'bow_left', label: 'Çap kapalak-galstuk', shape: { type: 'polygon', points: '200,174 170,160 170,188' } },
      { id: 'bow_right', label: "Öng kapalak-galstuk", shape: { type: 'polygon', points: '200,174 230,160 230,188' } },
    ],
    details: [
      { shape: { type: 'circle', cx: 180, cy: 106, r: 5 }, fill: '#1E293B' },
      { shape: { type: 'circle', cx: 220, cy: 106, r: 5 }, fill: '#1E293B' },
      { shape: { type: 'ellipse', cx: 200, cy: 127, rx: 8, ry: 6 }, fill: '#1E293B' },
      { shape: { type: 'path', d: 'M190 140 Q200 148 210 140' }, stroke: '#1E293B', strokeWidth: 3 },
      { shape: { type: 'circle', cx: 200, cy: 174, r: 6 }, fill: '#1E293B' },
    ],
  },
  // 3. TRANSPORT
  {
    id: 'car',
    order: 7,
    title: 'Quvnoq Maşina',
    emoji: '🚗',
    categoryId: 'transport',
    category: 'Transport',
    difficulty: 'Oson',
    voiceIntro: "Vrum-vrum! Quvnoq maşinani qölingiz bilan böyang!",
    regions: [
      { id: 'sun', label: 'Quyoş', shape: { type: 'circle', cx: 335, cy: 56, r: 26 } },
      { id: 'road', label: "Yöl", shape: { type: 'rect', x: 0, y: 248, width: 400, height: 72 } },
      {
        id: 'cabin',
        label: 'Tom qismi',
        shape: { type: 'path', d: 'M115 156 L146 96 L246 96 L278 156 Z' },
      },
      {
        id: 'body',
        label: 'Maşina tanasi',
        shape: {
          type: 'path',
          d: 'M52 178 C52 162 66 152 84 152 L310 152 C334 152 350 166 350 186 L350 220 C350 228 342 234 334 234 L68 234 C58 234 52 226 52 216 Z',
        },
      },
      { id: 'win_front', label: 'Old oyna', shape: { type: 'polygon', points: '204,108 240,108 264,148 204,148' } },
      { id: 'win_back', label: 'Orqa oyna', shape: { type: 'polygon', points: '152,108 194,108 194,148 128,148' } },
      { id: 'headlight', label: 'Çiroq', shape: { type: 'ellipse', cx: 336, cy: 184, rx: 11, ry: 14 } },
      { id: 'wheel_left_tire', label: 'Orqa ğildirak', shape: { type: 'circle', cx: 120, cy: 234, r: 34 } },
      { id: 'wheel_right_tire', label: 'Old ğildirak', shape: { type: 'circle', cx: 282, cy: 234, r: 34 } },
      { id: 'wheel_left_rim', label: 'Orqa disk', shape: { type: 'circle', cx: 120, cy: 234, r: 16 } },
      { id: 'wheel_right_rim', label: 'Old disk', shape: { type: 'circle', cx: 282, cy: 234, r: 16 } },
    ],
    details: [
      { shape: { type: 'path', d: 'M25 284 L75 284 M125 284 L175 284 M225 284 L275 284 M325 284 L375 284' }, stroke: '#1E293B', strokeWidth: 4 },
      { shape: { type: 'rect', x: 186, y: 170, width: 20, height: 7, rx: 3.5 }, fill: '#1E293B' },
    ],
  },
  {
    id: 'ship',
    order: 8,
    title: 'Yelkanli Kema',
    emoji: '⛵',
    categoryId: 'transport',
    category: 'Transport',
    difficulty: 'Oson',
    voiceIntro: "Dengizda suzayotgan yelkanli kemani va tölqinlarni ranglang!",
    regions: [
      { id: 'sun', label: 'Quyoş', shape: { type: 'circle', cx: 74, cy: 62, r: 26 } },
      { id: 'flag', label: 'Bayroqça', shape: { type: 'polygon', points: '204,34 252,48 204,62' } },
      { id: 'sail_main', label: 'Katta yelkan', shape: { type: 'polygon', points: '204,68 296,192 204,192' } },
      { id: 'sail_front', label: 'Old yelkan', shape: { type: 'polygon', points: '194,82 114,192 194,192' } },
      { id: 'hull', label: 'Kema tanasi', shape: { type: 'polygon', points: '78,202 322,202 292,256 108,256' } },
      {
        id: 'waves',
        label: "Dengiz tölqini",
        shape: { type: 'path', d: 'M0 256 Q50 240 100 256 T200 256 T300 256 T400 256 L400 320 L0 320 Z' },
      },
    ],
    details: [
      { shape: { type: 'rect', x: 196, y: 32, width: 7, height: 170, rx: 3 }, fill: '#1E293B' },
      { shape: { type: 'circle', cx: 152, cy: 228, r: 9 }, fill: '#FFFFFF', stroke: '#1E293B', strokeWidth: 3 },
      { shape: { type: 'circle', cx: 200, cy: 228, r: 9 }, fill: '#FFFFFF', stroke: '#1E293B', strokeWidth: 3 },
      { shape: { type: 'circle', cx: 248, cy: 228, r: 9 }, fill: '#FFFFFF', stroke: '#1E293B', strokeWidth: 3 },
    ],
  },
  {
    id: 'train',
    order: 9,
    title: 'Quvnoq Parovoz',
    emoji: '🚂',
    categoryId: 'transport',
    category: 'Transport',
    difficulty: 'Örtacha',
    voiceIntro: "Çuh-çuh! Parovozni va uning ğildiraklarini çiroyli ranglarga böyang!",
    regions: [
      { id: 'smoke_1', label: 'Tutun 1', shape: { type: 'circle', cx: 296, cy: 74, r: 16 } },
      { id: 'smoke_2', label: 'Tutun 2', shape: { type: 'circle', cx: 326, cy: 52, r: 22 } },
      { id: 'chimney', label: "Möri", shape: { type: 'polygon', points: '274,140 310,140 318,98 266,98' } },
      { id: 'cab_roof', label: 'Kabina tomi', shape: { type: 'rect', x: 84, y: 88, width: 108, height: 20, rx: 8 } },
      { id: 'cab', label: 'Kabina', shape: { type: 'rect', x: 94, y: 108, width: 88, height: 118, rx: 6 } },
      { id: 'cab_win', label: 'Kabina oynasi', shape: { type: 'rect', x: 112, y: 122, width: 52, height: 44, rx: 8 } },
      { id: 'boiler', label: 'Old qismi', shape: { type: 'rect', x: 182, y: 140, width: 146, height: 86, rx: 14 } },
      { id: 'bumper', label: 'Bamper', shape: { type: 'polygon', points: '328,198 358,226 328,226' } },
      { id: 'wheel_1', label: 'Katta ğildirak', shape: { type: 'circle', cx: 138, cy: 234, r: 32 } },
      { id: 'wheel_2', label: "Örta ğildirak", shape: { type: 'circle', cx: 222, cy: 240, r: 24 } },
      { id: 'wheel_3', label: 'Old ğildirak', shape: { type: 'circle', cx: 294, cy: 240, r: 24 } },
    ],
    details: [
      { shape: { type: 'path', d: 'M16 268 L384 268' }, stroke: '#1E293B', strokeWidth: 5 },
      { shape: { type: 'circle', cx: 138, cy: 234, r: 10 }, fill: '#FFFFFF', stroke: '#1E293B', strokeWidth: 3 },
      { shape: { type: 'circle', cx: 222, cy: 240, r: 8 }, fill: '#FFFFFF', stroke: '#1E293B', strokeWidth: 3 },
      { shape: { type: 'circle', cx: 294, cy: 240, r: 8 }, fill: '#FFFFFF', stroke: '#1E293B', strokeWidth: 3 },
    ],
  },
  {
    id: 'rocket',
    order: 10,
    title: 'Fazoviy Raketa',
    emoji: '🚀',
    categoryId: 'transport',
    category: 'Transport',
    difficulty: 'Örtacha',
    voiceIntro: "Kosmosga uçayotgan raketani, olovni va sayyorani böyaymiz!",
    regions: [
      { id: 'planet', label: 'Sayyora', shape: { type: 'circle', cx: 318, cy: 84, r: 28 } },
      { id: 'star_1', label: 'Çap yulduz', shape: { type: 'polygon', points: '76,62 83,78 100,80 87,92 91,108 76,100 61,108 65,92 52,80 69,78' } },
      { id: 'star_2', label: 'Pastki yulduz', shape: { type: 'polygon', points: '86,216 91,228 104,230 94,239 97,252 86,245 75,252 78,239 68,230 81,228' } },
      { id: 'fin_left', label: 'Çap qanot', shape: { type: 'path', d: 'M158 182 L114 236 L158 228 Z' } },
      { id: 'fin_right', label: "Öng qanot", shape: { type: 'path', d: 'M242 182 L286 236 L242 228 Z' } },
      { id: 'flame_outer', label: 'Katta olov', shape: { type: 'path', d: 'M172 242 C164 276 184 300 200 310 C216 300 236 276 228 242 Z' } },
      { id: 'flame_inner', label: 'Içki olov', shape: { type: 'path', d: 'M184 242 C180 264 192 280 200 288 C208 280 220 264 216 242 Z' } },
      { id: 'body', label: 'Raketa korpusi', shape: { type: 'path', d: 'M156 106 L244 106 C252 154 248 206 234 242 L166 242 C152 206 148 154 156 106 Z' } },
      { id: 'nose', label: 'Raketa uçi', shape: { type: 'path', d: 'M200 26 C224 54 238 80 244 106 L156 106 C162 80 176 54 200 26 Z' } },
      { id: 'window_ring', label: 'Oyna hoşiyasi', shape: { type: 'circle', cx: 200, cy: 156, r: 28 } },
      { id: 'window_glass', label: 'Oyna', shape: { type: 'circle', cx: 200, cy: 156, r: 18 } },
    ],
    details: [
      { shape: { type: 'path', d: 'M280 98 Q318 68 356 72' }, stroke: '#1E293B', strokeWidth: 3.5 },
    ],
  },
  // 4. UY VA SHIRINLIK
  {
    id: 'house',
    order: 11,
    title: 'Çiroyli Uyça',
    emoji: '🏠',
    categoryId: 'home_treats',
    category: 'Uy va Tort',
    difficulty: 'Oson',
    voiceIntro: "Bu çiroyli uyça! Tomini, devorlarini va quyoşni öz qölingiz bilan böyang!",
    regions: [
      { id: 'sky_sun', label: 'Quyoş', shape: { type: 'circle', cx: 68, cy: 62, r: 28 } },
      {
        id: 'cloud',
        label: 'Bulut',
        shape: {
          type: 'path',
          d: 'M285 75 C270 75 262 63 268 52 C271 42 283 37 294 42 C300 30 318 28 327 39 C338 38 349 47 347 59 C354 66 347 75 335 75 Z',
        },
      },
      { id: 'grass', label: 'Maysa', shape: { type: 'path', d: 'M0 262 Q200 245 400 262 L400 320 L0 320 Z' } },
      { id: 'chimney', label: "Möri", shape: { type: 'rect', x: 248, y: 78, width: 28, height: 55, rx: 4 } },
      { id: 'wall', label: 'Devor', shape: { type: 'rect', x: 112, y: 150, width: 176, height: 118, rx: 6 } },
      { id: 'roof', label: 'Tom', shape: { type: 'polygon', points: '90,154 200,72 310,154' } },
      { id: 'door', label: 'Eşik', shape: { type: 'rect', x: 178, y: 196, width: 44, height: 72, rx: 22 } },
      { id: 'win_left', label: 'Çap deraza', shape: { type: 'rect', x: 130, y: 178, width: 34, height: 34, rx: 6 } },
      { id: 'win_right', label: "Öng deraza", shape: { type: 'rect', x: 236, y: 178, width: 34, height: 34, rx: 6 } },
      { id: 'attic_win', label: 'Çordoq deraza', shape: { type: 'circle', cx: 200, cy: 122, r: 16 } },
    ],
    details: [
      { shape: { type: 'circle', cx: 212, cy: 236, r: 3.5 }, fill: '#1E293B' },
      { shape: { type: 'path', d: 'M147 178 L147 212 M130 195 L164 195' }, stroke: '#1E293B', strokeWidth: 3 },
      { shape: { type: 'path', d: 'M253 178 L253 212 M236 195 L270 195' }, stroke: '#1E293B', strokeWidth: 3 },
      {
        shape: {
          type: 'path',
          d: 'M68 24 L68 14 M68 100 L68 110 M30 62 L20 62 M106 62 L116 62 M41 35 L33 27 M95 89 L103 97 M95 35 L103 27 M41 89 L33 97',
        },
        stroke: '#1E293B',
        strokeWidth: 3.5,
      },
    ],
  },
  {
    id: 'cake',
    order: 12,
    title: 'Bayram Torti',
    emoji: '🎂',
    categoryId: 'home_treats',
    category: 'Uy va Tort',
    difficulty: 'Örtacha',
    voiceIntro: "Şamçalari yonib turgan bayram tortini mazali ranglarga böyang!",
    regions: [
      { id: 'plate', label: 'Tarelka', shape: { type: 'ellipse', cx: 200, cy: 274, rx: 140, ry: 20 } },
      { id: 'bottom_tier', label: 'Pastki qavat', shape: { type: 'rect', x: 96, y: 196, width: 208, height: 74, rx: 12 } },
      { id: 'top_tier', label: 'Yuqori qavat', shape: { type: 'rect', x: 124, y: 126, width: 152, height: 70, rx: 12 } },
      {
        id: 'icing',
        label: 'Krem qatlami',
        shape: {
          type: 'path',
          d: 'M124 138 C124 126 134 126 144 126 L256 126 C266 126 276 126 276 138 L276 154 C264 166 250 144 238 158 C226 170 212 146 200 160 C188 172 174 146 162 158 C150 170 136 146 124 156 Z',
        },
      },
      { id: 'candle_1', label: '1-şam', shape: { type: 'rect', x: 154, y: 78, width: 14, height: 48, rx: 4 } },
      { id: 'candle_2', label: '2-şam', shape: { type: 'rect', x: 193, y: 72, width: 14, height: 54, rx: 4 } },
      { id: 'candle_3', label: '3-şam', shape: { type: 'rect', x: 232, y: 78, width: 14, height: 48, rx: 4 } },
      { id: 'flame_1', label: '1-alanga', shape: { type: 'path', d: 'M161 48 C170 60 170 72 161 76 C152 72 152 60 161 48 Z' } },
      { id: 'flame_2', label: '2-alanga', shape: { type: 'path', d: 'M200 42 C209 54 209 66 200 70 C191 66 191 54 200 42 Z' } },
      { id: 'flame_3', label: '3-alanga', shape: { type: 'path', d: 'M239 48 C248 60 248 72 239 76 C230 72 230 60 239 48 Z' } },
      { id: 'cherry_left', label: 'Çap olça', shape: { type: 'circle', cx: 144, cy: 232, r: 12 } },
      { id: 'cherry_mid', label: "Örta olça", shape: { type: 'circle', cx: 200, cy: 232, r: 12 } },
      { id: 'cherry_right', label: "Öng olça", shape: { type: 'circle', cx: 256, cy: 232, r: 12 } },
    ],
  },
];
