import { ArchiveRecord, SheetTab, UserArchivist } from '../types';

export const SHEET_TABS: SheetTab[] = [
  // 1. مكاتب المديرية الأساسية
  {
    id: 'office_users',
    name: 'مكتب التكوين والوسائل',
    color: 'emerald',
    description: 'ملفات الموظفين، التكوين وتحسين المستوى، إدارة الوسائل المادية، والتوظيف والترقية ومسار الخدمة.',
    parentGroup: 'directorate_direct'
  },
  {
    id: 'office_appeals',
    name: 'مكتب الطعون',
    color: 'rose',
    description: 'الطعون الإدارية والنزاعات المهنية ودراسة الشكاوى والقرارات التأديبية المنظمة.',
    parentGroup: 'directorate_direct'
  },
  
  // 2. المديرية الفرعية للتنظيم
  {
    id: 'office_regulation',
    name: 'مكتب التنظيم',
    color: 'blue',
    description: 'المقررات التنظيمية والمراسلات والمناشير والتعليمات لتنظيم الميزانية والأملاك العامة.',
    parentGroup: 'sub_dir_regulation'
  },
  {
    id: 'office_states_followup',
    name: 'مكتب المتابعة للولايات',
    color: 'cyan',
    description: 'متابعة الميزانيات المحلية للولايات وتدقيق الحسابات الإدارية وإقرارات الميزانية الجهوية.',
    parentGroup: 'sub_dir_regulation'
  },
  {
    id: 'office_mun_followup',
    name: 'مكتب المتابعة للبلديات',
    color: 'teal',
    description: 'متابعة الميزانيات والاعتمادات المالية الموجهة للبلديات وجداول تصفية النفقات البلدية.',
    parentGroup: 'sub_dir_regulation'
  },

  // 3. المديرية الفرعية للتقديرات
  {
    id: 'office_estimates',
    name: 'مكتب التقديرات',
    color: 'amber',
    description: 'دراسات تقديرات ميزانية التسيير والتجهيز، توقعات الموارد والموازنة المالية الجهوية للولايات.',
    parentGroup: 'sub_dir_estimates'
  },
  {
    id: 'office_regional_development',
    name: 'مكتب التنمية الجهوية',
    color: 'orange',
    description: 'برامج التنمية الجهوية، الاستثمارات المشتركة، موازنة الصناديق التنموية ومشاريع الهضاب والجنوب.',
    parentGroup: 'sub_dir_estimates'
  },
  {
    id: 'office_budget_census',
    name: 'مكتب التعدادات الميزانية',
    color: 'yellow',
    description: 'الإحصاء المالي الدوري، التعدادات العامة للوظائف والمناصب ومتابعة الكتلة الأجرية للمؤسسات العمومية.',
    parentGroup: 'sub_dir_estimates'
  },

  // 4. المديرية الفرعية لمتابعة المشاريع والبرامج المحلية
  {
    id: 'office_sectoral_programs',
    name: 'مكتب متابعة البرامج القطاعية غير الممركزة ومخططات البلدية للتنمية',
    color: 'indigo',
    description: 'متابعة العمليات الاستثمارية غير الممركزة ومخططات PCD الخاصة بالبلديات والتأشير على رخص العمليات الميزانياتية.',
    parentGroup: 'sub_dir_projects'
  },
  {
    id: 'office_budget_summary',
    name: 'مكتب التلخيص الميزانياتي',
    color: 'purple',
    description: 'الحسابات التلخيصية للميزانية، التقارير الدورية حول وتيرة استهلاك القروض وتسوية النفقات الملتزم بها.',
    parentGroup: 'sub_dir_projects'
  },
  {
    id: 'office_it_system',
    name: 'مكتب إدخال نظام المعلوماتية',
    color: 'violet',
    description: 'الرقمنة، تسيير قواعد البيانات الميزانياتية، وإدراج الأنظمة المدمجة ومتابعة البوابة الرقمية للوزارة.',
    parentGroup: 'sub_dir_projects'
  }
];

export const ARCHIVISTS: UserArchivist[] = [];

export const INITIAL_RECORDS: ArchiveRecord[] = [];
