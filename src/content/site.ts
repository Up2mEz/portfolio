import type { L } from '@/lib/i18n';

export const person = {
  name: 'Thanakrit Samoenar',
  nameTh: 'ธนกฤต เสมอหน้า',
  email: 'thanakritsamoena@gmail.com',
  github: 'https://github.com/Up2mEz',
  linkedin: 'https://www.linkedin.com/in/thanakrit-samoena',
};

export const hero = {
  headline: {
    en: 'Thanakrit Samoenar. AI engineering student at KMITL.',
    th: 'ธนกฤต เสมอหน้า นักศึกษาปัญญาประดิษฐ์ ปี 3 สจล.',
  } as L,
  sub: {
    en: 'I work on RAG and LLM serving, and wrote the business plan for a Top 24 lending prototype.',
    th: 'ผมทำงานด้าน RAG และ LLM serving และเขียนแผนธุรกิจของต้นแบบระบบสินเชื่อที่เข้ารอบ 24 ทีมสุดท้าย',
  } as L,
  photoAlt: { en: 'Thanakrit Samoenar in front of Mount Fuji', th: 'ธนกฤต เสมอหน้า หน้าภูเขาไฟฟูจิ' } as L,
};

export const recognition: { rank: L; event: string; note?: L; year: string }[] = [
  { rank: { en: '2nd place', th: 'อันดับ 2' }, event: 'Codex Meetup Bangkok', note: { en: 'Flood Readiness Copilot. Ranked by community vote among 10 teams.', th: 'Flood Readiness Copilot จัดอันดับด้วยคะแนนโหวตของ 10 ทีม' }, year: '2026' },
  { rank: { en: '3rd place', th: 'อันดับ 3' }, event: 'Edge-AI for Intelligent Transport Systems Hackathon (Super AI SS6)', year: '2026' },
  { rank: { en: 'Top 24 finalist', th: 'เข้ารอบ 24 ทีมสุดท้าย' }, event: 'NTT DATA Digital Innovation Challenge', note: { en: 'Merchant Lending Platform, with my team.', th: 'Merchant Lending Platform กับทีมของผม' }, year: '2026' },
];

export const about = {
  body: {
    en: 'I am a third-year student in Artificial Intelligence Technology at KMITL (2024-present). My project work so far covers retrieval experiments for Thai clinical guidelines, an analysis of LLM serving on an A100, and the analysis, business plan and part of the build for a merchant lending prototype. I am looking for a summer internship (May to July) and can work remotely.',
    th: 'ผมเป็นนักศึกษาปี 3 สาขาเทคโนโลยีปัญญาประดิษฐ์ สจล. (2567 ถึงปัจจุบัน) งานโครงการที่ผ่านมาประกอบด้วยการทดลอง retrieval สำหรับแนวปฏิบัติทางคลินิกภาษาไทย การวิเคราะห์ LLM serving บน A100 และการวิเคราะห์ แผนธุรกิจ และส่วนหนึ่งของการพัฒนาต้นแบบระบบสินเชื่อสำหรับร้านค้า ผมกำลังหาฝึกงานช่วง summer (พฤษภาคมถึงกรกฎาคม) และทำงานทางไกลได้',
  } as L,
};

// Skills link to the case study where the skill was used. Skills without a case study are listed separately.
export const skills: { group: L; used: { name: string; slugs: string[] }[] }[] = [
  { group: { en: 'LLM systems', th: 'LLM systems' }, used: [
    { name: 'RAG', slugs: ['thai-ncd-rag'] },
    { name: 'Retrieval evaluation', slugs: ['thai-ncd-rag'] },
    { name: 'LangGraph', slugs: ['thai-ncd-rag', 'merchant-lending'] },
    { name: 'vLLM', slugs: ['mango-llm-serving'] },
    { name: 'Quantization research', slugs: ['mango-llm-serving'] },
  ] },
  { group: { en: 'Programming', th: 'Programming' }, used: [
    { name: 'Python', slugs: ['thai-ncd-rag', 'merchant-lending', 'mango-llm-serving'] },
  ] },
];

export const skillsWithoutCaseStudy: string[] = [
  'C++', 'PyTorch', 'TensorFlow', 'scikit-learn', 'Knowledge distillation', 'OpenCV', 'YOLO', 'OCR', 'NLTK', 'spaCy', 'FastAPI', 'Streamlit', 'Git', 'Jupyter',
];

export const ui = {
  nav: {
    work: { en: 'Work', th: 'ผลงาน' },
    about: { en: 'About', th: 'เกี่ยวกับผม' },
    skills: { en: 'Skills', th: 'ทักษะ' },
    contact: { en: 'Contact', th: 'ติดต่อ' },
  },
  menu: { en: 'Menu', th: 'เมนู' } as L,
  skip: { en: 'Skip to content', th: 'ข้ามไปยังเนื้อหา' } as L,
  email: { en: 'Email me', th: 'ส่งอีเมล' } as L,
  workTitle: { en: 'Work', th: 'ผลงาน' } as L,
  workIntro: { en: 'Each page says what I did, what the team did, how it was measured and where the result stops.', th: 'แต่ละหน้าบอกว่าผมทำอะไร ทีมทำอะไร วัดผลอย่างไร และผลลัพธ์ครอบคลุมแค่ไหน' } as L,
  aboutTitle: { en: 'About', th: 'เกี่ยวกับผม' } as L,
  skillsTitle: { en: 'Skills', th: 'ทักษะ' } as L,
  skillsNote: { en: 'Skills with a link were used in that project.', th: 'ทักษะที่มีลิงก์คือทักษะที่ใช้ในโครงการนั้น' } as L,
  skillsOther: { en: 'Also on my résumé, no case study here yet', th: 'อยู่ใน résumé ของผมแต่ยังไม่มี case study ในเว็บนี้' } as L,
  contactTitle: { en: 'Contact', th: 'ติดต่อ' } as L,
  contactBody: { en: 'Email is the fastest way to reach me.', th: 'ติดต่อทางอีเมลเร็วที่สุด' } as L,
  back: { en: 'All work', th: 'ผลงานทั้งหมด' } as L,
  sections: {
    context: { en: 'Context', th: 'บริบท' },
    mine: { en: 'What I did', th: 'ส่วนที่ผมทำ' },
    team: { en: 'What the team did', th: 'ส่วนที่ทีมทำ' },
    decisions: { en: 'Key decisions', th: 'การตัดสินใจหลัก' },
    result: { en: 'Result', th: 'ผลลัพธ์' },
    limits: { en: 'Limits', th: 'ข้อจำกัด' },
    stack: { en: 'Tools', th: 'เครื่องมือ' },
  },
  chart: {
    title: { en: 'Recall@5 on 52 answerable test questions', th: 'Recall@5 บนคำถามทดสอบที่ตอบได้ 52 ข้อ' } as L,
    dense: { en: 'Dense only', th: 'Dense อย่างเดียว' } as L,
    hybrid: { en: 'Dense + BM25 (hybrid)', th: 'Dense + BM25 (hybrid)' } as L,
    rerank: { en: 'Hybrid + reranker', th: 'Hybrid + reranker' } as L,
    source: { en: 'Source: team repository report. Retrieval coverage, not answer accuracy.', th: 'ที่มา: รายงานใน repository ของทีม เป็นความครอบคลุมของ retrieval ไม่ใช่ความถูกต้องของคำตอบ' } as L,
  },
  meta: {
    title: { en: 'Thanakrit Samoenar | AI engineering portfolio', th: 'ธนกฤต เสมอหน้า | portfolio ด้าน AI engineering' } as L,
    description: { en: 'Case studies in RAG, LLM serving and business analysis, with my role, results and limits for each.', th: 'case study ด้าน RAG, LLM serving และ business analysis พร้อมบทบาท ผลลัพธ์ และข้อจำกัดของแต่ละงาน' } as L,
  },
};
