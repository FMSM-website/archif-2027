export interface ArchiveRecord {
  id: string;
  subFileNumber: string; // رقم الملف الفرعي
  producer: string; // المصدر / المنتج
  title: string; // عنوان الملف / عنوان الملف الفرعي
  ultimateDates: string; // التواريخ القصوى
  remark: string; // ملاحظة
  boxNumber: string; // رقم العلبة (مثال: N7/877)
  cardNumber: string; // رقم البطاقة (مثال: 877)
  fundTitle: string; // عنوان الرصيد (مثال: ملفات مستخدمين)
  archivistName: string; // اسم الأرشيفي (معرف من الجلسة)
  department: string; // المصلحة (مثال: أرشيف المديرية الجهوية للميزانية)
  sheet: string; // اسم ورقة الكلاسور أو التصنيف (مثال: 'office_users' | 'office_appeals' إلخ)
  fileType?: string; // نوع الملف الأرشيفي (مثال: مقرر، مراسلة، محضر، كشف...)
  scannedFile?: string; // الملف الممسوح ضوئياً (Base64)
  scannedFileName?: string; // اسم الملف الممسوح
  scannedText?: string; // النص المستخرج بالذكاء الاصطناعي (OCR) للبحث الفوري
  createdAt: string;
  updatedAt?: string;
}

export interface SheetTab {
  id: string; // معرف داخلي للمكتب
  name: string; // اسم المكتب بالعربية
  color: string; // لون مميز للمكتب لجاذبية بصرية
  description: string; // وصف للمكتب والمهام الأرشيفية له
  parentGroup?: string; // المجموعة الكبرى (المديرية الفرعية أو الإدارة)
}

export interface UserArchivist {
  username: string;
  fullName: string;
  role: string;
  avatar: string; // الصورة الرمزية
  matsaleh: string; // المصلحة التابع لها
}

export interface SearchFilters {
  query: string;
  sheetId: string; // 'all' أو ورقة محددة
  boxNumber: string;
  year: string;
  producer: string;
}
