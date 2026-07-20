import React, { useState } from 'react';
import { ArchiveRecord } from '../types';
import { FileText, X, Check, Copy, ExternalLink, Download } from 'lucide-react';

interface DocumentViewerModalProps {
  record: ArchiveRecord;
  onClose: () => void;
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({ record, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyText = () => {
    if (!record.scannedText) return;
    navigator.clipboard.writeText(record.scannedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isPdf = record.scannedFileName?.toLowerCase().endsWith('.pdf');

  // Utility to highlight queries
  const renderHighlightedText = (text: string) => {
    return <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-800 text-right">{text}</pre>;
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border-2 border-emerald-600/25 overflow-hidden w-full max-w-5xl max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-[#0a3d62] text-white p-4 px-6 flex items-center justify-between sticky top-0 z-10 select-none">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 bg-[#145374] rounded-lg text-emerald-300">
              <FileText size={18} />
            </span>
            <div className="text-right">
              <h3 className="font-bold text-sm font-sans">
                مستعرض الوثائق المؤرشفة والمسح الضوئي (OCR)
              </h3>
              <p className="text-[10px] text-slate-300 mt-0.5">
                الملف الفرعي: {record.subFileNumber} — {record.title}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-lg text-slate-200 hover:text-white transition-colors cursor-pointer"
            title="إغلاق النافذة"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Content Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0 bg-slate-50/50">
          
          {/* Right Column (in Arabic layout): Document Preview */}
          <div className="bg-white rounded-xl border border-slate-200/80 p-4 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <span className="text-xs font-bold text-slate-700 font-sans flex items-center gap-1">
                  🖼️ الملف الضوئي المرفق:
                </span>
                <span className="text-[11px] bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-600 font-mono">
                  {record.scannedFileName || 'وثيقة_ممسوحة.jpg'}
                </span>
              </div>

              {record.scannedFile ? (
                <div className="flex-1 flex items-center justify-center min-h-[350px]">
                  {isPdf ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
                      <FileText size={48} className="text-red-500 mb-3" />
                      <p className="text-xs font-bold text-slate-700">مستند PDF رقمي</p>
                      <p className="text-[10px] text-slate-400 mt-1 max-w-xs leading-relaxed">
                        تم تحميل ملف PDF ممسوح ضوئياً بنجاح. يمكنك استعراض الملف كاملاً بفتحه في تبويب جديد أو تنزيله لجهازك مباشرة.
                      </p>
                      <div className="flex gap-2.5 mt-4">
                        <a
                          href={record.scannedFile}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 px-4 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <ExternalLink size={13} />
                          فتح الملف في تبويب مستقل ↗
                        </a>
                        <a
                          href={record.scannedFile}
                          download={record.scannedFileName || 'document.pdf'}
                          className="p-2 px-4 bg-slate-700 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Download size={13} />
                          تحميل الملف 📥
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full rounded-xl overflow-hidden border border-slate-200 max-h-[450px] overflow-y-auto flex justify-center bg-slate-100 p-2">
                      <img
                        src={record.scannedFile}
                        alt="Scanned Document"
                        className="max-h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full min-h-[350px] flex flex-col items-center justify-center p-8 text-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl">
                  <FileText size={44} className="text-slate-300 mb-2" />
                  <p className="text-xs font-bold text-slate-500">لا يوجد مستند ضوئي مرفق بهذا السجل</p>
                  <p className="text-[10px] text-slate-400 mt-1">يمكنك إرفاق ملف ضوئي عبر تعديل بيانات السجل واستخدام ماسح الذكاء الاصطناعي.</p>
                </div>
              )}
            </div>

            {record.scannedFile && !isPdf && (
              <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                <a
                  href={record.scannedFile}
                  download={record.scannedFileName || 'scanned_image.png'}
                  className="p-2 px-4 bg-slate-700 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Download size={13} />
                  تنزيل الصورة المؤرشفة 📥
                </a>
              </div>
            )}
          </div>

          {/* Left Column: OCR Extracted Text Display */}
          <div className="bg-white rounded-xl border border-slate-200/80 p-4 flex flex-col shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <span className="text-xs font-bold text-slate-700 font-sans flex items-center gap-1">
                🌟 النصوص المفهرسة المستخرجة تلقائياً (OCR):
              </span>
              
              {record.scannedText && (
                <button
                  onClick={handleCopyText}
                  className={`p-1.5 px-3 rounded-lg text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                    copied
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                  title="نسخ محتويات النص الضوئي بالكامل"
                >
                  {copied ? (
                    <>
                      <Check size={13} />
                      <span>تم النسخ!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>نسخ النص</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto max-h-[450px] bg-slate-50 rounded-xl p-4 border border-slate-100 min-h-[300px]">
              {record.scannedText ? (
                renderHighlightedText(record.scannedText)
              ) : (
                <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-400">
                  <FileText size={36} className="text-slate-300 mb-2" />
                  <p className="text-xs font-semibold text-slate-500">لا توجد نصوص مستخرجة</p>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    هذا الملف لا يحوي نصوصاً ضوئية مفهرسة حتى الآن. يرجى تعديله واستخدام ميزة الفحص بالذكاء الاصطناعي.
                  </p>
                </div>
              )}
            </div>

            <div className="bg-emerald-50/50 rounded-lg p-3 border border-emerald-100/60 text-[10px] text-emerald-800 leading-relaxed mt-4 text-right">
              ℹ️ <strong>ملاحظة هامة:</strong> النصوص والبيانات أعلاه تم استخلاصها آلياً باستعمال نموذج الذكاء الاصطناعي <strong>Gemini 3.5 Flash</strong>، وهي مفهرسة بالكامل ويمكنك إيجاد هذا السجل بمجرد البحث عن أي كلمة أو جدول أو رقم وارد بداخلها مباشرة في شريط البحث الرئيسي.
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 px-6 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="p-2 px-5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all cursor-pointer shadow-sm select-none"
          >
            إغلاق المستعرض
          </button>
        </div>

      </div>
    </div>
  );
};
