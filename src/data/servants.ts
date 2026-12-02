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
        image: '/assets/aistudio/image_9f11bc2f.png',
        bio: 'خادم الألحان القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'hymns-2',
        name: 'باصون كيرلس هاني',
        image: '/assets/aistudio/image_f9743ed4.png',
        bio: 'خادم الألحان القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'hymns-3',
        name: 'باصون وليد',
        image: '/assets/aistudio/image_7b6b9779.png',
        bio: 'خادم الألحان القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'hymns-4',
        name: 'باصون بولس',
        image: '/assets/aistudio/image_5cd8f721.png',
        bio: 'خادم الألحان القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'hymns-5',
        name: 'باصون جوزيف رزق',
        image: '/assets/aistudio/image_18426e7b.png',
        bio: 'خادم الألحان القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'hymns-6',
        name: 'باصون أنطونيوس ثروت',
        image: '/assets/aistudio/image_c57b9023.png',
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
        name: 'تاسوني مادونا',
        image: '/assets/aistudio/image_6c424aae.png',
        bio: 'خادمة اللغة القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'coptic-2',
        name: 'تاسوني أناسيمون',
        image: '/assets/aistudio/image_06b5fe9c.png',
        bio: 'خادمة اللغة القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'coptic-3',
        name: 'باصون روماني جرجس',
        image: '/assets/aistudio/image_2673cc2a.png',
        bio: 'خادم اللغة القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'coptic-4',
        name: 'تاسوني دميانة',
        image: '/assets/aistudio/image_d87cb9ec.png',
        bio: 'خادمة اللغة القبطية بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'coptic-5',
        name: 'تاسوني كاترين',
        image: '/assets/aistudio/image_1c8e4d97.png',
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
        name: 'باصون نبيل',
        image: '/assets/aistudio/image_32adbd27.png',
        bio: 'خادم الطقس والمحفوظات بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'rites-2',
        name: 'تاسوني نعمة',
        image: '/assets/aistudio/image_e49088d7.png',
        bio: 'خادمة الطقس والمحفوظات بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'rites-3',
        name: 'تاسوني يوستينا',
        image: '/assets/aistudio/image_f7cc9602.png',
        bio: 'خادمة الطقس والمحفوظات بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'rites-4',
        name: 'تاسوني ماريان',
        image: '/assets/aistudio/image_b0a2d21e.png',
        bio: 'خادمة الطقس والمحفوظات بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'rites-5',
        name: 'تاسوني ميرنا',
        image: '/assets/aistudio/image_b7315b7b.png',
        bio: 'خادمة الطقس والمحفوظات بمدرسة ثيؤدور للشمامسة',
      },
      {
        id: 'rites-6',
        name: 'تاسوني فيفيان',
        image: '/assets/aistudio/image_efcaad57.png',
        bio: 'خادمة الطقس والمحفوظات بمدرسة ثيؤدور للشمامسة',
      },
    ],
  },
];
