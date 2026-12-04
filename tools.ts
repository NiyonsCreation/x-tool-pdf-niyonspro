export type Tool={id:string;nameBn:string;nameEn:string;descBn:string;descEn:string;category:'pdf'|'image';icon:string;popular?:boolean;implemented:boolean};
export const tools:Tool[]=[
 {id:'merge-pdf',nameBn:'PDF মার্জ',nameEn:'Merge PDF',descBn:'একাধিক PDF এক ফাইলে যুক্ত করুন',descEn:'Combine multiple PDFs into one file',category:'pdf',icon:'layers',popular:true,implemented:true},
 {id:'split-pdf',nameBn:'PDF স্প্লিট',nameEn:'Split PDF',descBn:'নির্বাচিত পৃষ্ঠা আলাদা PDF করুন',descEn:'Extract selected pages into a new PDF',category:'pdf',icon:'scissors',popular:true,implemented:true},
 {id:'compress-pdf',nameBn:'PDF কমপ্রেস',nameEn:'Compress PDF',descBn:'PDF পুনর্গঠন করে অপ্রয়োজনীয় ডেটা কমান',descEn:'Re-save PDF to optimize structure',category:'pdf',icon:'minimize',implemented:true},
 {id:'rotate-pdf',nameBn:'PDF ঘোরান',nameEn:'Rotate PDF',descBn:'সব পৃষ্ঠা ৯০ ডিগ্রি ঘোরান',descEn:'Rotate all pages by 90 degrees',category:'pdf',icon:'rotate-cw',implemented:true},
 {id:'pdf-to-jpg',nameBn:'PDF থেকে JPG',nameEn:'PDF to JPG',descBn:'PDF পৃষ্ঠাকে JPG ছবিতে রূপান্তর করুন',descEn:'Render PDF pages as JPG images',category:'pdf',icon:'file-image',implemented:false},
 {id:'jpg-to-pdf',nameBn:'JPG থেকে PDF',nameEn:'JPG to PDF',descBn:'এক বা একাধিক ছবি দিয়ে PDF তৈরি করুন',descEn:'Create a PDF from one or more images',category:'pdf',icon:'file-plus',implemented:true},
 {id:'watermark-pdf',nameBn:'PDF ওয়াটারমার্ক',nameEn:'Add PDF Watermark',descBn:'প্রতিটি পাতায় টেক্সট ওয়াটারমার্ক যোগ করুন',descEn:'Add a text watermark to every page',category:'pdf',icon:'stamp',implemented:true},
 {id:'page-numbers',nameBn:'পৃষ্ঠা নম্বর',nameEn:'Add Page Numbers',descBn:'PDF-এর প্রতিটি পাতায় নম্বর বসান',descEn:'Add page numbers to each page',category:'pdf',icon:'list-ordered',implemented:true},
 {id:'image-compress',nameBn:'ইমেজ কমপ্রেস',nameEn:'Image Compressor',descBn:'ছবির ফাইল সাইজ কমান',descEn:'Reduce image file size',category:'image',icon:'image-down',popular:true,implemented:true},
 {id:'image-resize',nameBn:'ইমেজ রিসাইজ',nameEn:'Image Resizer',descBn:'ছবির প্রস্থ ও উচ্চতা পরিবর্তন করুন',descEn:'Change image dimensions',category:'image',icon:'scan',implemented:true},
 {id:'image-convert',nameBn:'ইমেজ কনভার্টার',nameEn:'Image Converter',descBn:'JPG, PNG ও WebP ফরম্যাটে রূপান্তর করুন',descEn:'Convert JPG, PNG and WebP formats',category:'image',icon:'repeat',implemented:true},
 {id:'image-crop',nameBn:'ইমেজ ক্রপার',nameEn:'Image Cropper',descBn:'ছবির চারপাশের অংশ কেটে ফেলুন',descEn:'Crop image edges',category:'image',icon:'crop',implemented:true},
 {id:'image-rotate',nameBn:'ইমেজ ঘোরান',nameEn:'Rotate Image',descBn:'ছবি ঘোরান বা উল্টে দিন',descEn:'Rotate or flip an image',category:'image',icon:'rotate-cw',implemented:true},
 {id:'image-watermark',nameBn:'ইমেজ ওয়াটারমার্ক',nameEn:'Image Watermark',descBn:'ছবিতে টেক্সট ওয়াটারমার্ক বসান',descEn:'Place a text watermark on an image',category:'image',icon:'stamp',implemented:true},
 {id:'passport-photo',nameBn:'পাসপোর্ট ছবি ক্রপার',nameEn:'Passport Photo Cropper',descBn:'নির্দিষ্ট মাপে পাসপোর্ট ছবি তৈরি করুন',descEn:'Crop a photo to a passport size',category:'image',icon:'contact',implemented:false},
 {id:'pdf-ocr',nameBn:'PDF OCR',nameEn:'PDF OCR',descBn:'স্ক্যান করা PDF থেকে টেক্সট বের করুন',descEn:'Extract text from scanned PDFs',category:'pdf',icon:'scan-text',implemented:false},
 {id:'pdf-to-word',nameBn:'PDF থেকে Word',nameEn:'PDF to Word',descBn:'সম্পাদনাযোগ্য Word ফাইলে রূপান্তর',descEn:'Convert to editable Word documents',category:'pdf',icon:'file-text',implemented:false},
 {id:'background-remover',nameBn:'ব্যাকগ্রাউন্ড রিমুভার',nameEn:'Background Remover',descBn:'ছবির ব্যাকগ্রাউন্ড সরান',descEn:'Remove image backgrounds',category:'image',icon:'eraser',implemented:false}
];
