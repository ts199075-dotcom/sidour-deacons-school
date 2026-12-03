
/**
 * ملف بيانات الخدام
 * لإضافة خادم جديد أو تعديل اسمه أو صورته أو نبذته، قم بتعديل القائمة الخاصة بقسمه أدناه.
 * الترتيب محفوظ كما ورد من إدارة المدرسة.
 */
export interface Servant {
  id: string;
  name: string;
  image: string;
  bio: string;
}

export interface ServantDepartment {
  id: 'hymns' | 'coptic' | 'rites';
  order: string;
  title: string;
  subtitle: string;
  servants: Servant[];
}

const asset = (path: string) => `${import.meta.env.BASE_URL}assets/aistudio/${path}`;

export const SERVANT_DEPARTMENTS: ServantDepartment[] = [
  {
    id: 'hymns',
    order: 'أولاً',
    title: 'خدام الألحان',
    subtitle: 'مسؤولون عن تعليم وتسليم الألحان القبطية السنوية والموسمية لجميع المراحل',
    servants: [
      {
        id: 'hymns-1',
        name: 'باصون كيرلس القس مينا',
        image: asset('image_9f11bc2f.png'),
        bio: 'خادم الألحان القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'hymns-2',
        name: 'باصون كيرلس هاني',
        image: asset('image_f9743ed4.png'),
        bio: 'خادم الألحان القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'hymns-3',
        name: 'باصون وليد عادل',
        image: asset('image_7b6b9779.png'),
        bio: 'خادم الألحان القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'hymns-4',
        name: 'باصون بولس خليل',
        image: asset('image_5cd8f721.png'),
        bio: 'خادم الألحان القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'hymns-5',
        name: 'باصون جوزيف رزق',
        image: asset('image_18426e7b.png'),
        bio: 'خادم الألحان القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'hymns-6',
        name: 'باصون أنطونيوس ثروت',
        image: asset('image_c57b9023.png'),
        bio: 'خادم الألحان القبطية بمدرسة ثيؤدور للشمامسة',
      },
    ],
  },
  {
    id: 'coptic',
    order: 'ثانياً',
    title: 'خدام اللغة القبطية',
    subtitle: 'مسؤولون عن تعليم الأبجدية القبطية وقواعد القراءة والنطق السليم',
    servants: [
      {
        id: 'coptic-1',
        name: 'تاسوني مادونا سعد',
        image: asset('image_6c424aae.png'),
        bio: 'خادمة اللغة القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'coptic-2',
        name: 'تاسوني أناسيمون رزق',
        image: asset('image_06b5fe9c.png'),
        bio: 'خادمة اللغة القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'coptic-3',
        name: 'باصون روماني جرجس',
        image: asset('image_2673cc2a.png'),
        bio: 'خادم اللغة القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'coptic-4',
        name: 'تاسوني دميانة طلعت',
        image: asset('image_d87cb9ec.png'),
        bio: 'خادمة اللغة القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'coptic-5',
        name: 'تاسوني كاترين موريس',
        image: asset('image_1c8e4d97.png'),
        bio: 'خادمة اللغة القبطية بمدرسة ثيؤدور للشمامسة',
      },
    ],
  },
  {
    id: 'rites',
    order: 'ثالثاً',
    title: 'خدام الطقس والمحفوظات',
    subtitle: 'مسؤولون عن تعليم الطقس الكنسي وصلوات الأجبية المقدسة لجميع المراحل',
    servants: [
      {
        id: 'rites-1',
        name: 'باصون نبيل منير',
        image: asset('image_32adbd27.png'),
        bio: 'خادم الطقس والمحفوظات بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'rites-2',
        name: 'تاسوني نعمة يوسف',
        image: asset('image_e49088d7.png'),
        bio: 'خادمة الطقس والمحفوظات بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'rites-3',
        name: 'تاسوني يوستينا طلعت',
        image: asset('image_f7cc9602.png'),
        bio: 'خادمة الطقس والمحفوظات بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'rites-4',
        name: 'تاسوني ماريان مكرم',
        image: asset('image_b0a2d21e.png'),
        bio: 'خادمة الطقس والمحفوظات بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'rites-5',
        name: 'تاسوني ميرنا ملاك',
        image: asset('image_b7315b7b.png'),
        bio: 'خادمة الطقس والمحفوظات بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'rites-6',
        name:  'تاسوني فيفيان نبيل',
        image: asset('image_efcaad57.png'),
        bio: 'خادمة الطقس والمحفوظات بمدرسة ثيؤدور للشمامسة',
      },
    ],
  },
];
