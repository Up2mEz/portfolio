import type { L } from '@/lib/i18n';

// Every claim traces to the owner's confirmed experience register (evidence IDs below).
// Set visible: false to keep a project out of the build until role and results are confirmed.

export type Decision = { title: L; body: L };

export type Project = {
  slug: string;
  visible: boolean;
  evidence: string;
  title: string;
  year: string;
  kind: L;
  context: L;
  oneLine: L;
  metric: { value: string; label: L };
  mine: L[];
  team: L[];
  decisions: Decision[];
  result: L;
  chart?: 'recall';
  limits: L;
  stack: string[];
  link?: { href: string; label: L };
  privateNote?: L;
};

export const projects: Project[] = [
  {
    slug: 'thai-ncd-rag',
    visible: true,
    evidence: 'E001',
    title: 'Thai NCD RAG',
    year: '2026',
    kind: { en: 'Team project, retrieval research', th: 'โครงการทีม งานวิจัยด้าน retrieval' },
    context: {
      en: 'A question-answering system over Thai clinical guidelines for non-communicable diseases. Every answer has to cite the passage it came from.',
      th: 'ระบบถามตอบจากแนวปฏิบัติทางคลินิกภาษาไทยของโรคไม่ติดต่อเรื้อรัง ทุกคำตอบต้องอ้างอิงย่อหน้าที่ใช้ตอบ',
    },
    oneLine: {
      en: 'I built retrieval and answering, and ran the experiments on how to retrieve.',
      th: 'ผมทำส่วน retrieval กับการตอบคำถาม และทดลองเปรียบเทียบวิธีค้น',
    },
    metric: { value: '80.8% → 88.5%', label: { en: 'Recall@5, dense vs hybrid retrieval, 52 test questions', th: 'Recall@5 ของ dense เทียบกับ hybrid คำถามทดสอบ 52 ข้อ' } },
    mine: [
      { en: 'Retrieval (team Track B): chunking, dense and keyword search, reranking.', th: 'ส่วน retrieval (Track B ของทีม): chunking, ค้นแบบ dense และ keyword, reranking' },
      { en: 'Question answering, evaluation and safety (Track C): citation checks and guardrails.', th: 'ส่วนตอบคำถาม ประเมินผล และความปลอดภัย (Track C): ตรวจ citation และ guardrails' },
      { en: 'Corpus cleanup and OCR review for the guideline documents.', th: 'ช่วยทำความสะอาด corpus และตรวจ OCR ของเอกสารแนวปฏิบัติ' },
    ],
    team: [
      { en: 'Dataset construction and the gold answers were led by a teammate.', th: 'การสร้างชุดข้อมูลและคำตอบอ้างอิงนำโดยเพื่อนร่วมทีม' },
      { en: 'Teammates reviewed the gold answers for fidelity to the source.', th: 'เพื่อนร่วมทีมตรวจความตรงของคำตอบอ้างอิงกับต้นฉบับ' },
    ],
    decisions: [
      {
        title: { en: 'Search small, answer with big', th: 'ค้นด้วยชิ้นเล็ก ตอบด้วยบริบทใหญ่' },
        body: {
          en: 'Parent-child chunking. Retrieval matches 128-token passages, then returns their 512-token parent chunk so the model sees the surrounding context.',
          th: 'ใช้ parent-child chunking ค้นด้วยช่วง 128 token แล้วคืน parent chunk 512 token เพื่อให้โมเดลเห็นบริบทรอบข้าง',
        },
      },
      {
        title: { en: 'Add keyword search to dense retrieval', th: 'เพิ่มการค้นด้วย keyword เข้ากับ dense' },
        body: {
          en: 'Dense retrieval (bge-m3) was combined with BM25 over character 3-grams, which suits Thai text that has no spaces between words. A reranker was tested on top.',
          th: 'รวม dense retrieval (bge-m3) กับ BM25 แบบ character 3-gram ซึ่งเหมาะกับภาษาไทยที่ไม่มีช่องว่างระหว่างคำ และทดสอบ reranker เพิ่มอีกชั้น',
        },
      },
      {
        title: { en: 'Compare workflows, not just models', th: 'เปรียบเทียบ workflow ไม่ใช่แค่โมเดล' },
        body: {
          en: 'A fixed pipeline, a LangGraph workflow and a ReAct agent were run on the same questions, with a local web demo for manual checks.',
          th: 'รัน fixed pipeline, LangGraph และ ReAct agent บนคำถามชุดเดียวกัน พร้อมเดโมเว็บบนเครื่องสำหรับตรวจด้วยมือ',
        },
      },
    ],
    result: {
      en: 'On 52 answerable test questions, Recall@5 was 80.8% for dense, 88.5% for hybrid and 91.3% for hybrid with reranking. Dense and hybrid both used parent-child chunking already, so the gain comes from adding keyword search.',
      th: 'บนคำถามทดสอบที่ตอบได้ 52 ข้อ Recall@5 ของ dense เท่ากับ 80.8% ของ hybrid 88.5% และของ hybrid พร้อม reranking 91.3% ทั้ง dense และ hybrid ใช้ parent-child chunking อยู่แล้ว ผลที่เพิ่มจึงมาจากการเพิ่ม keyword search',
    },
    chart: 'recall',
    limits: {
      en: 'The test set is small. Recall@5 measures whether the right passage was retrieved, not whether the answer was correct. Answers were judged by an LLM. Chunk sizes were chosen on pilot data, so I do not claim parent-child chunking beat fixed-size chunks on the test set. There is no clinical validation and the system is not for patient care. Figures are as reported in the team repository.',
      th: 'ชุดทดสอบมีขนาดเล็ก Recall@5 วัดว่าดึงย่อหน้าที่ถูกต้องมาได้หรือไม่ ไม่ใช่ว่าคำตอบถูกหรือไม่ คำตอบถูกตัดสินโดย LLM ขนาด chunk เลือกจากข้อมูลนำร่อง ผมจึงไม่อ้างว่า parent-child ชนะ fixed-size บนชุดทดสอบ ไม่มีการตรวจสอบทางคลินิกและไม่ใช้กับผู้ป่วยจริง ตัวเลขอ้างอิงตามที่รายงานใน repository ของทีม',
    },
    stack: ['Python', 'bge-m3', 'BM25', 'LangGraph', 'Typhoon'],
    link: { href: 'https://github.com/Chaiporn2005/thai-ncd-guideline-qa', label: { en: 'Team repository on GitHub', th: 'Repository ของทีมบน GitHub' } },
  },
  {
    slug: 'merchant-lending',
    visible: true,
    evidence: 'E002',
    title: 'Merchant Lending Platform',
    year: '2026',
    kind: { en: 'Team prototype, NTT DATA Digital Innovation Challenge', th: 'ต้นแบบของทีม NTT DATA Digital Innovation Challenge' },
    context: {
      en: 'Small merchants without formal income records struggle to get loans, and lenders have little evidence to assess them. The team built a lending prototype around that gap.',
      th: 'ร้านค้ารายย่อยที่ไม่มีเอกสารรายได้ขอสินเชื่อได้ยาก และผู้ให้กู้มีหลักฐานน้อยในการประเมิน ทีมสร้างต้นแบบสินเชื่อเพื่อปิดช่องว่างนี้',
    },
    oneLine: {
      en: 'I analyzed the merchants and wrote the business plan, and built part of the app.',
      th: 'ผมวิเคราะห์กลุ่มร้านค้า เขียนแผนธุรกิจ และพัฒนาส่วนหนึ่งของแอป',
    },
    metric: { value: 'Top 24', label: { en: 'Finalist, NTT DATA Digital Innovation Challenge 2026', th: 'เข้ารอบสุดท้าย NTT DATA Digital Innovation Challenge 2026' } },
    mine: [
      { en: 'Business side: analyzed the target merchants and the gaps in existing lending processes, then developed the business plan.', th: 'ด้านธุรกิจ: วิเคราะห์กลุ่มร้านค้าเป้าหมายและช่องว่างของกระบวนการสินเชื่อเดิม แล้วจัดทำแผนธุรกิจ' },
      { en: 'Mobile loan application flows, daily QR-sales settlement and payment recovery.', th: 'flow การขอสินเชื่อบนมือถือ การ settlement ยอดขาย QR รายวัน และการติดตามชำระเงิน' },
      { en: 'Python document-review services, and a LangGraph prototype that checks balance continuity across bank statements and keeps a review trace.', th: 'บริการตรวจเอกสารด้วย Python และต้นแบบ LangGraph ที่ตรวจความต่อเนื่องของยอดคงเหลือในใบ statement พร้อมเก็บ trace การตรวจ' },
    ],
    team: [
      { en: 'The rest of the system, including the bank and merchant back-end services and the back office, was built by teammates.', th: 'ส่วนอื่นของระบบ รวมถึงบริการหลังบ้านของธนาคารและร้านค้า และ back office พัฒนาโดยเพื่อนร่วมทีม' },
    ],
    decisions: [
      {
        title: { en: 'Tie repayment to daily sales', th: 'ผูกการชำระคืนกับยอดขายรายวัน' },
        body: {
          en: 'Repayment is settled from the merchant’s daily QR sales, which also gives the lender a running record of income.',
          th: 'การชำระคืนถูกหักจากยอดขาย QR รายวันของร้านค้า ซึ่งทำให้ผู้ให้กู้มีบันทึกรายได้ต่อเนื่องไปด้วย',
        },
      },
      {
        title: { en: 'Staff decide, the system gathers evidence', th: 'เจ้าหน้าที่ตัดสิน ระบบรวบรวมหลักฐาน' },
        body: {
          en: 'The document-review service prepares evidence and a trace for lending staff. It does not approve or reject a loan.',
          th: 'บริการตรวจเอกสารเตรียมหลักฐานและ trace ให้เจ้าหน้าที่สินเชื่อ ระบบไม่อนุมัติหรือปฏิเสธสินเชื่อเอง',
        },
      },
    ],
    result: {
      en: 'The team reached the Top 24 finalist round and had a working demo. I have no measured business or model results to report.',
      th: 'ทีมเข้ารอบ 24 ทีมสุดท้ายและมีเดโมที่ใช้งานได้ ผมยังไม่มีผลลัพธ์เชิงตัวเลขทางธุรกิจหรือโมเดลที่จะรายงาน',
    },
    limits: {
      en: 'This is a prototype built on synthetic data. It has had no production use, no real money and no live model acceptance. The LangGraph workflow is a prototype.',
      th: 'เป็นต้นแบบที่ใช้ข้อมูลสังเคราะห์ ไม่เคยใช้งานจริง ไม่มีเงินจริง และไม่ผ่านการยอมรับโมเดลในการใช้งานจริง workflow LangGraph เป็นเพียงต้นแบบ',
    },
    stack: ['Flutter', 'Python', 'LangGraph', 'Go', 'Next.js'],
    privateNote: {
      en: 'The source repository is private, so there is no code link.',
      th: 'repository ของโครงการเป็น private จึงไม่มีลิงก์โค้ด',
    },
  },
  {
    slug: 'mango-llm-serving',
    visible: true,
    evidence: 'E004',
    title: 'Mango LLM Serving',
    year: '2026',
    kind: { en: 'Team project, performance analysis', th: 'โครงการทีม วิเคราะห์ประสิทธิภาพ' },
    context: {
      en: 'Serve an LLM on one NVIDIA A100 (40 GB) so that requests meet their latency target while using as little energy as possible.',
      th: 'ให้บริการ LLM บน NVIDIA A100 (40 GB) หนึ่งตัว ให้ request ผ่านเป้า latency โดยใช้พลังงานน้อยที่สุด',
    },
    oneLine: {
      en: 'I analyzed the bottlenecks and proposed settings. The team built and tuned the final setup.',
      th: 'ผมวิเคราะห์คอขวดและเสนอค่าตั้ง ทีมเป็นผู้พัฒนาและปรับค่าสุดท้าย',
    },
    metric: { value: '3.64x', label: { en: 'On-time requests per joule vs BF16 baseline (team result)', th: 'on-time requests ต่อ joule เทียบ baseline BF16 (ผลของทีม)' } },
    mine: [
      { en: 'Analyzed prefill bottlenecks and the hardware memory limits to guide which experiments to run.', th: 'วิเคราะห์คอขวดของ prefill และข้อจำกัดหน่วยความจำฮาร์ดแวร์ เพื่อชี้ว่าควรทดลองอะไร' },
      { en: 'Proposed batch token budgets, a prefill limit for long prompts, and a thinking-token budget that leaves room for the final answer.', th: 'เสนอ batch token budget, ขีดจำกัด prefill สำหรับ prompt ยาว และ thinking-token budget ที่เผื่อพื้นที่ไว้ตอบ' },
      { en: 'Researched and proposed quantization approaches.', th: 'ค้นคว้าและเสนอแนวทาง quantization' },
    ],
    team: [
      { en: 'Implementing the INT8 quantizer, the scheduler and adaptive speculative decoding, and choosing the final settings, were team work.', th: 'การเขียน INT8 quantizer, scheduler, adaptive speculative decoding และการเลือกค่าสุดท้ายเป็นงานของทีม' },
    ],
    decisions: [
      {
        title: { en: 'Budget tokens by what the hardware can hold', th: 'กำหนด token ตามที่ฮาร์ดแวร์รับไหว' },
        body: {
          en: 'Batch size and prompt length were limited by memory on the A100, so the budgets started from the memory limit instead of from a default.',
          th: 'ขนาด batch และความยาว prompt ถูกจำกัดด้วยหน่วยความจำของ A100 จึงตั้ง budget จากขีดจำกัดหน่วยความจำ ไม่ใช่ค่าเริ่มต้น',
        },
      },
      {
        title: { en: 'Reserve room for the answer', th: 'เผื่อพื้นที่ไว้สำหรับคำตอบ' },
        body: {
          en: 'A reasoning model can spend its whole token allowance thinking. A thinking-token budget keeps space for the final answer.',
          th: 'โมเดลแบบ reasoning อาจใช้ token หมดไปกับการคิด thinking-token budget จึงเผื่อที่ไว้สำหรับคำตอบสุดท้าย',
        },
      },
    ],
    result: {
      en: 'The team’s final setup met the latency target on all 300 benchmark requests and reached 3.64x the on-time requests per joule of the BF16 baseline at a 400 W power limit.',
      th: 'ค่าสุดท้ายของทีมผ่านเป้า latency ครบทั้ง 300 request และได้ on-time requests ต่อ joule เป็น 3.64 เท่าของ baseline BF16 ที่ power limit 400 W',
    },
    limits: {
      en: 'The 3.64x figure measures energy efficiency, not latency speed-up. It is the team’s result and cannot be credited to my proposals alone. Figures are as reported in the team repository.',
      th: 'ตัวเลข 3.64 เท่าวัดประสิทธิภาพพลังงาน ไม่ใช่ความเร็ว latency เป็นผลของทีมและไม่ใช่ผลจากข้อเสนอของผมเพียงอย่างเดียว ตัวเลขอ้างอิงตามที่รายงานใน repository ของทีม',
    },
    stack: ['vLLM', 'INT8 W8A8', 'Speculative decoding', 'NVIDIA A100'],
    link: { href: 'https://github.com/Up2mEz/Mango-Optimization', label: { en: 'Team repository on GitHub', th: 'Repository ของทีมบน GitHub' } },
  },
];

export const visibleProjects = projects.filter((p) => p.visible);
export const getProject = (slug: string) => visibleProjects.find((p) => p.slug === slug);
