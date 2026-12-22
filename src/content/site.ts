import type { L } from '@/lib/i18n';

export const person = {
  name: 'Thanakrit Samoena',
  nameTh: 'ธนกฤต เสมอหน้า',
  email: 'thanakritsamoena@gmail.com',
  github: 'https://github.com/Up2mEz',
  linkedin: 'https://www.linkedin.com/in/thanakrit-samoena',
};

export const hero = {
  /** The accent part is set in the accent color. */
  headline: {
    lead: { en: 'I use AI on the', th: 'ผมใช้ AI แก้' } as L,
    accent: { en: 'problems around me.', th: 'ปัญหาที่อยู่รอบตัว' } as L,
  },
  sub: {
    en: 'Third-year AI student at KMITL. I pick a real problem, build the model, then measure whether it solves it.',
    th: 'นักศึกษา AI ปี 3 สจล. ผมเลือกปัญหาจริง สร้างโมเดล แล้ววัดว่ามันแก้ปัญหานั้นได้จริงไหม',
  } as L,
  /** The problems behind the projects, each linking to its case study. */
  problems: [
    { slug: 'parking-guidance', icon: 'car', text: { en: 'Finding a free parking space', th: 'หาช่องจอดรถว่าง' } },
    { slug: 'merchant-lending', icon: 'store', text: { en: 'Lending to small shops', th: 'ปล่อยสินเชื่อให้ร้านค้าเล็ก ๆ' } },
    { slug: 'thai-ncd-rag', icon: 'search', text: { en: 'Searching long clinical guidelines', th: 'ค้นแนวปฏิบัติทางคลินิกที่ยาวมาก' } },
  ] as { slug: string; icon: 'car' | 'store' | 'search'; text: L }[],
  photoAlt: { en: 'Thanakrit Samoena leaning on a lakeside fence with Mount Fuji behind', th: 'ธนกฤต เสมอหน้า ยืนพิงรั้วริมทะเลสาบ มีภูเขาไฟฟูจิอยู่ด้านหลัง' } as L,
};

export const recognition: { rank: L; event: string; note?: L; year: string }[] = [
  { rank: { en: '2nd place', th: 'อันดับ 2' }, event: 'Codex Meetup Bangkok', note: { en: 'Flood Readiness Copilot, ranked by community vote among 10 teams', th: 'Flood Readiness Copilot จัดอันดับด้วยคะแนนโหวตของ 10 ทีม' }, year: '2026' },
  { rank: { en: '3rd place', th: 'อันดับ 3' }, event: 'Edge-AI for Intelligent Transport Systems Hackathon', note: { en: 'Super AI SS6', th: 'Super AI SS6' }, year: '2026' },
  { rank: { en: 'Top 24 finalist', th: 'เข้ารอบ 24 ทีมสุดท้าย' }, event: 'NTT DATA Digital Innovation Challenge', note: { en: 'Merchant Lending Platform, with my team', th: 'Merchant Lending Platform กับทีมของผม' }, year: '2026' },
];

/** Earlier achievements from the résumé, shown as one quiet line under the main recognition row. */
export const earlier: { text: L; year: string }[] = [
  { text: { en: 'Gold medal, STEM and Microcontroller Project, 46th ICT Academic Competition', th: 'เหรียญทอง โครงงาน STEM และ Microcontroller การแข่งขันวิชาการ ICT ครั้งที่ 46' }, year: '2023' },
  { text: { en: 'Bronze medal, Computer Programming, Student Arts and Crafts Competition', th: 'เหรียญทองแดง Computer Programming งานศิลปหัตถกรรมนักเรียน' }, year: '2022' },
  { text: { en: 'Participant, YES Talent Camp GenAI Hackathon, sponsored by Mitr Phol Group', th: 'ผู้เข้าร่วม YES Talent Camp GenAI Hackathon สนับสนุนโดยกลุ่มมิตรผล' }, year: '2025' },
];

export const about = {
  body: {
    en: 'This year I worked on three team projects. On the Thai clinical-guideline Q&A system I took retrieval. On the LLM-serving experiment I worked out what the A100 could hold. On the lending prototype I did the merchant analysis and the business plan, and built part of the app.',
    th: 'ปีนี้ผมทำโปรเจกต์ทีมสามงาน ในระบบถามตอบแนวปฏิบัติทางคลินิกภาษาไทย ผมดูแลส่วน retrieval ในการทดลอง LLM serving ผมวิเคราะห์ว่า A100 รับอะไรไหว ส่วนต้นแบบระบบสินเชื่อ ผมวิเคราะห์กลุ่มร้านค้ากับเขียนแผนธุรกิจ และพัฒนาแอปบางส่วน',
  } as L,
  facts: [
    { icon: 'school', text: { en: 'Third year, B.Sc. Artificial Intelligence Technology, KMITL', th: 'ปี 3 วท.บ. เทคโนโลยีปัญญาประดิษฐ์ สจล.' } },
    { icon: 'translate', text: { en: 'Thai (native), English (conversational)', th: 'ภาษาไทย (เจ้าของภาษา) ภาษาอังกฤษ (สื่อสารได้)' } },
  ] as { icon: 'school' | 'translate'; text: L }[],
};

/** Tools on the résumé, grouped. Items without a logo render as text. Links to case studies are derived from projects.ts. */
export const toolGroups: { group: L; items: string[] }[] = [
  { group: { en: 'Languages', th: 'ภาษา' }, items: ['Python', 'C++'] },
  { group: { en: 'LLM systems', th: 'LLM systems' }, items: ['LangGraph', 'vLLM', 'RAG', 'Retrieval evaluation', 'Quantization research'] },
  { group: { en: 'Machine learning', th: 'Machine learning' }, items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Knowledge distillation'] },
  { group: { en: 'Vision and NLP', th: 'Vision และ NLP' }, items: ['OpenCV', 'spaCy', 'YOLO', 'OCR', 'NLTK'] },
  { group: { en: 'Building', th: 'การพัฒนา' }, items: ['FastAPI', 'Streamlit', 'Flutter', 'Git', 'Jupyter'] },
];

export const ui = {
  nav: {
    work: { en: 'Projects', th: 'โปรเจกต์' },
    about: { en: 'About', th: 'เกี่ยวกับผม' },
    tools: { en: 'Tools', th: 'เครื่องมือ' },
    contact: { en: 'Contact', th: 'ติดต่อ' },
  },
  menu: { en: 'Menu', th: 'เมนู' } as L,
  close: { en: 'Close', th: 'ปิด' } as L,
  skip: { en: 'Skip to content', th: 'ข้ามไปยังเนื้อหา' } as L,
  email: { en: 'Email me', th: 'ส่งอีเมล' } as L,
  toolsLabel: { en: 'Tools I use', th: 'เครื่องมือที่ใช้' } as L,
  recognitionLabel: { en: 'Recognition', th: 'รางวัล' } as L,
  workTitle: { en: 'Projects', th: 'โปรเจกต์' } as L,
  workIntro: { en: 'Team and solo projects, with my part marked on each.', th: 'โปรเจกต์ทีมและโปรเจกต์เดี่ยว ทุกงานระบุว่าส่วนไหนเป็นของผม' } as L,
  readMore: { en: 'Read the case study', th: 'อ่าน case study' } as L,
  aboutTitle: { en: 'About', th: 'เกี่ยวกับผม' } as L,
  toolsTitle: { en: 'Tools', th: 'เครื่องมือ' } as L,
  toolsIntro: { en: 'Tools with an underline were used in one of the projects above.', th: 'เครื่องมือที่มีเส้นใต้คือเครื่องมือที่ใช้ในโปรเจกต์ด้านบน' } as L,
  contactTitle: { en: 'Contact', th: 'ติดต่อ' } as L,
  contactBody: { en: 'Email is the quickest way to reach me.', th: 'ติดต่อทางอีเมลเร็วที่สุด' } as L,
  copy: { en: 'Copy email', th: 'คัดลอกอีเมล' } as L,
  copied: { en: 'Copied', th: 'คัดลอกแล้ว' } as L,
  back: { en: 'All projects', th: 'โปรเจกต์ทั้งหมด' } as L,
  next: { en: 'Next project', th: 'โปรเจกต์ถัดไป' } as L,
  sections: {
    context: { en: 'Context', th: 'บริบท' },
    mine: { en: 'What I did', th: 'ส่วนที่ผมทำ' },
    team: { en: 'What the team did', th: 'ส่วนที่ทีมทำ' },
    decisions: { en: 'Decisions', th: 'การตัดสินใจ' },
    result: { en: 'Result', th: 'ผลลัพธ์' },
    limits: { en: 'Limits', th: 'ข้อจำกัด' },
    figures: { en: 'From the project', th: 'ภาพจากโปรเจกต์' },
    tools: { en: 'Tools', th: 'เครื่องมือ' },
  },
  meta: {
    title: { en: 'Thanakrit Samoena | AI engineering portfolio', th: 'ธนกฤต เสมอหน้า | portfolio ด้าน AI engineering' } as L,
    description: { en: 'Case studies in RAG, LLM serving and business analysis, each with my role, the result and its limits.', th: 'case study ด้าน RAG, LLM serving และ business analysis พร้อมบทบาทของผม ผลลัพธ์ และข้อจำกัด' } as L,
  },
};

export const diagramText = {
  retrieval: {
    query: { en: 'Query', th: 'คำถาม' } as L,
    matched: { en: 'Matched: a 128-token passage', th: 'ค้นเจอ: ช่วง 128 token' } as L,
    returned: { en: 'Returned: its 512-token parent chunk', th: 'ส่งให้โมเดล: parent chunk 512 token' } as L,
    caption: { en: 'How parent-child retrieval works', th: 'parent-child retrieval ทำงานอย่างไร' } as L,
  },
  lending: {
    steps: [
      { en: 'Daily QR sales', th: 'ยอดขาย QR รายวัน' },
      { en: 'Repayment settled', th: 'หักชำระคืน' },
      { en: 'Evidence review', th: 'ตรวจหลักฐาน' },
      { en: 'Staff decide', th: 'เจ้าหน้าที่ตัดสิน' },
    ] as L[],
    caption: { en: 'How a loan moves through the prototype', th: 'สินเชื่อเดินทางผ่านต้นแบบอย่างไร' } as L,
  },
  tokens: {
    prompt: { en: 'Prompt (prefill)', th: 'Prompt (prefill)' } as L,
    thinking: { en: 'Thinking budget', th: 'งบการคิด' } as L,
    answer: { en: 'Reserved for the answer', th: 'เผื่อไว้สำหรับคำตอบ' } as L,
    caption: { en: 'Token budget per request (proportions are illustrative)', th: 'งบ token ต่อ request (สัดส่วนเป็นภาพประกอบ)' } as L,
  },
  recall: {
    title: { en: 'Recall@5 on 52 answerable test questions', th: 'Recall@5 บนคำถามทดสอบที่ตอบได้ 52 ข้อ' } as L,
    dense: { en: 'Dense only', th: 'Dense อย่างเดียว' } as L,
    hybrid: { en: 'Dense + BM25', th: 'Dense + BM25' } as L,
    rerank: { en: 'Hybrid + reranker', th: 'Hybrid + reranker' } as L,
    source: { en: 'From the team repository. This is retrieval coverage, not answer accuracy.', th: 'จาก repository ของทีม เป็นความครอบคลุมของ retrieval ไม่ใช่ความถูกต้องของคำตอบ' } as L,
  },
  parking: {
    raw: { en: 'Raw detector output', th: 'ผลดิบจาก detector' } as L,
    stable: { en: 'After hold and hysteresis', th: 'หลังใช้ hold และ hysteresis' } as L,
    caption: { en: 'Why the status stops flickering (illustrative)', th: 'ทำไมสถานะจึงไม่กะพริบ (ภาพประกอบ)' } as L,
  },
  distill: {
    teacher: { en: 'YOLO26x (teacher)', th: 'YOLO26x (teacher)' } as L,
    student: { en: 'YOLO26n (student)', th: 'YOLO26n (student)' } as L,
    device: { en: 'Runs on Jetson Nano', th: 'รันบน Jetson Nano' } as L,
    caption: { en: 'Teacher-student distillation', th: 'การทำ distillation แบบ teacher-student' } as L,
  },
  validation: {
    train: { en: 'Train', th: 'Train' } as L,
    valid: { en: 'Validation', th: 'Validation' } as L,
    earlier: { en: 'Earlier rows', th: 'แถวช่วงก่อน' } as L,
    later: { en: 'Later rows', th: 'แถวช่วงหลัง' } as L,
    caption: { en: 'Time-ordered split for the click-rate task (illustrative)', th: 'แบ่งตามลำดับเวลาสำหรับโจทย์ click-rate (ภาพประกอบ)' } as L,
  },
};
