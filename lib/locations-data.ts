export interface Location {
  id: string;
  name: string;
  nameAr: string;
  type: 'site' | 'artisan' | 'guesthouse' | 'food';
  description: string;
  descriptionAr: string;
  latitude: number;
  longitude: number;
  image: string;
  audioStory: string;
  audioStoryAr: string;
  address: string;
  addressAr: string;
  contact?: string;
  rating?: number;
  category?: string;
}

export const locationsData: Location[] = [
  {
    id: 'qalaa-beni-khaddach',
    name: 'Qaala Beni Khaddach',
    nameAr: 'قلعة بني خداش',
    type: 'site',
    description:
      'The ancient fortress of Beni Khaddach stands as a testament to centuries of Berber heritage. Built strategically on the hilltop, it overlooks the entire region and tells stories of resistance and tradition.',
    descriptionAr:
      'تقف قلعة بني خداش العريقة كشاهد على قرون من التراث الأمازيغي. بُنيت بشكل استراتيجي على قمة التل، وتطل على المنطقة بأكملها وتحكي قصصاً عن المقاومة والتقاليد.',
    latitude: 36.445,
    longitude: 9.123,
    image: 'https://images.unsplash.com/photo-1632621471074-512a0b13d2f6?w=400&h=300&fit=crop',
    audioStory:
      'Welcome to Qaala Beni Khaddach, an ancient fortress that has witnessed over a thousand years of history. This magnificent structure was built by Berber communities to protect their lands.',
    audioStoryAr:
      'أهلاً بك في قلعة بني خداش، حصن عريق شهد أكثر من ألف سنة من التاريخ. تم بناء هذا الهيكل الرائع من قبل المجتمعات الأمازيغية لحماية أراضيهم.',
    addressAr: 'قمة التل الشرقي',
    address: 'Eastern Hill Top',
    rating: 4.8,
  },
  {
    id: 'medina-souk',
    name: 'Medina & Souk',
    nameAr: 'المدينة القديمة والسوق',
    type: 'site',
    description:
      'The heart of Beni Khaddach where traditional markets come alive. Narrow streets, colorful stalls, and the aroma of spices create an authentic Tunisian experience you cannot miss.',
    descriptionAr:
      'قلب بني خداش حيث تنبض الأسواق التقليدية بالحياة. الشوارع الضيقة والأكشاك الملونة ورائحة التوابل تخلق تجربة تونسية أصيلة لا يمكنك أن تفوتها.',
    latitude: 36.442,
    longitude: 9.121,
    image: 'https://images.unsplash.com/photo-1555572173-c7db0d800b27?w=400&h=300&fit=crop',
    audioStory:
      'The medina of Beni Khaddach is a living museum. Every corner reveals history, every vendor has a story to tell. This is where locals gather and traditions flourish.',
    audioStoryAr:
      'مدينة بني خداش القديمة هي متحف حي. كل زاوية تكشف عن التاريخ، كل تاجر له قصة يرويها. هنا يجتمع السكان المحليون وتزدهر التقاليد.',
    addressAr: 'وسط المدينة',
    address: 'City Center',
    rating: 4.6,
  },
  {
    id: 'water-spring',
    name: 'Ancient Water Spring',
    nameAr: 'عين الماء القديمة',
    type: 'site',
    description:
      'A natural spring that has provided fresh water to the community for thousands of years. Surrounded by lush greenery, it is a peaceful oasis perfect for reflection and relaxation.',
    descriptionAr:
      'ينبوع طبيعي زود المجتمع بالمياه العذبة لآلاف السنين. محاط بالخضرة الزاهية، إنه واحة هادئة مثالية للتأمل والاسترخاء.',
    latitude: 36.448,
    longitude: 9.118,
    image: 'https://images.unsplash.com/photo-1500439529335-8e92f1230ba1?w=400&h=300&fit=crop',
    audioStory:
      'This water spring is more than just water - it is a source of life and community. Locals gather here to collect water and share stories, just as their ancestors did centuries ago.',
    audioStoryAr:
      'ينبوع الماء هذا هو أكثر من مجرد ماء - إنه مصدر الحياة والمجتمع. يجتمع السكان المحليون هنا لجمع الماء ومشاركة القصص، تماماً كما فعل أسلافهم قبل قرون.',
    addressAr: 'الشمال الغربي من المدينة',
    address: 'Northwest of City',
    rating: 4.5,
  },
  {
    id: 'artisan-pottery',
    name: 'Pottery Workshop - Haj Ahmed',
    nameAr: 'ورشة الفخار - الحاج أحمد',
    type: 'artisan',
    description:
      'Master potter Haj Ahmed creates beautiful handmade ceramics using ancient techniques passed down through generations. Each piece tells a story of craftsmanship and tradition.',
    descriptionAr:
      'يصنع الحاج أحمد الخزاف الماهر فخاريات جميلة مصنوعة يدوياً باستخدام تقنيات عريقة موروثة عبر الأجيال. كل قطعة تحكي قصة الحرفية والتقاليد.',
    latitude: 36.441,
    longitude: 9.122,
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=300&fit=crop',
    audioStory:
      'Haj Ahmed has been crafting pottery for over forty years. His hands have shaped thousands of pieces, each one unique and full of character. Watch as he transforms clay into art.',
    audioStoryAr:
      'يحتهن الحاج أحمد بصنع الفخار لأكثر من أربعين سنة. صاغت يداه آلاف القطع، كل واحدة فريدة وممتلئة بالشخصية. شاهده وهو يحول الطين إلى فن.',
    addressAr: 'شارع الحرفيين',
    address: 'Artisans Street',
    contact: '+216 XX XXX XXX',
    category: 'Pottery',
  },
  {
    id: 'artisan-weaving',
    name: 'Traditional Weaving - Fatima',
    nameAr: 'النسيج التقليدي - فاطمة',
    type: 'artisan',
    description:
      'Fatima creates stunning traditional textiles using age-old weaving techniques. Her colorful fabrics and carpets are sought after by collectors worldwide.',
    descriptionAr:
      'تصنع فاطمة نسيج تقليدي مذهل باستخدام تقنيات النسيج العتيقة. أقمشتها وسجاداتها الملونة مطلوبة من قبل الجامعين في جميع أنحاء العالم.',
    latitude: 36.443,
    longitude: 9.124,
    image: 'https://images.unsplash.com/photo-1535536411265-47f5d561e7a4?w=400&h=300&fit=crop',
    audioStory:
      'Traditional weaving is an art form that requires patience, precision, and passion. Fatima learned this craft from her mother and grandmother. Every thread tells a story of her heritage.',
    audioStoryAr:
      'النسيج التقليدي هو شكل من الفن يتطلب الصبر والدقة والشغف. تعلمت فاطمة هذه الحرفة من أمها وجدتها. كل خيط يحكي قصة إرثها.',
    addressAr: 'زقاق الحرفيات',
    address: 'Artisan Alley',
    contact: '+216 XX XXX XXX',
    category: 'Textiles',
  },
  {
    id: 'guesthouse-riad',
    name: 'Riad Beni Khaddach',
    nameAr: 'رياض بني خداش',
    type: 'guesthouse',
    description:
      'A charming traditional riad offering authentic hospitality in the heart of the medina. Comfortable rooms with beautiful courtyards and traditional Tunisian hospitality.',
    descriptionAr:
      'رياض تقليدي رائع يقدم الضيافة الأصيلة في قلب المدينة القديمة. غرف مريحة مع فنادق جميلة والضيافة التونسية التقليدية.',
    latitude: 36.442,
    longitude: 9.121,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop',
    audioStory:
      'At Riad Beni Khaddach, you experience true Tunisian hospitality. The owner and family welcome guests like old friends, sharing stories, meals, and memories.',
    audioStoryAr:
      'في رياض بني خداش، تختبر الضيافة التونسية الحقيقية. يستقبل صاحب المنزل والعائلة الضيوف مثل الأصدقاء القدماء، ويشاركون القصص والوجبات والذكريات.',
    addressAr: 'المدينة القديمة',
    address: 'Old Medina',
    contact: '+216 XX XXX XXX',
    category: 'Traditional Riad',
    rating: 4.7,
  },
  {
    id: 'guesthouse-garden',
    name: 'Garden House Retreat',
    nameAr: 'منزل الحديقة',
    type: 'guesthouse',
    description:
      'A peaceful retreat surrounded by olive groves and gardens. Perfect for those seeking tranquility and connection with nature while exploring the region.',
    descriptionAr:
      'ملاذ هادئ محاط بأشجار الزيتون والحدائق. مثالي لأولئك الذين يبحثون عن الهدوء والتواصل مع الطبيعة أثناء استكشاف المنطقة.',
    latitude: 36.45,
    longitude: 9.12,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=300&fit=crop',
    audioStory:
      'Nestled among ancient olive trees, the Garden House offers a serene escape. Wake up to the sound of birds and the scent of orange blossoms.',
    audioStoryAr:
      'متوطنة بين أشجار الزيتون القديمة، توفر منزل الحديقة هروباً هادئاً. استيقظ على صوت الطيور ورائحة أزهار البرتقال.',
    addressAr: 'خارج المدينة',
    address: 'Outside City',
    contact: '+216 XX XXX XXX',
    category: 'Garden Retreat',
    rating: 4.9,
  },
];
