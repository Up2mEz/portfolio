import type { Project } from './types';

// Every claim traces to the owner's confirmed experience register (evidence IDs below).
// Set visible: false to keep a project out of the build until role and results are confirmed.

export const projects: Project[] = [
  {
    slug: 'thai-ncd-rag',
    visible: true,
    evidence: 'E001',
    title: 'Thai NCD RAG',
    year: '2026',
    icon: 'search',
    kind: { en: 'Team project, retrieval research', th: 'โปรเจกต์ทีม งานวิจัยด้าน retrieval' },
    role: {
      en: 'I built the retrieval and answering parts, and ran the retrieval experiments.',
      th: 'ผมทำส่วน retrieval กับส่วนตอบคำถาม และทดลองเปรียบเทียบวิธีค้น',
    },
    context: {
      en: 'A question-answering system over Thai clinical guidelines for non-communicable diseases. Every answer has to cite the passage it came from.',
      th: 'ระบบถามตอบจากแนวปฏิบัติทางคลินิกภาษาไทยของโรคไม่ติดต่อเรื้อรัง ทุกคำตอบต้องอ้างอิงย่อหน้าที่ใช้ตอบ',
    },
    metric: { kind: 'range', from: 80.8, to: 88.5, unit: '%', decimals: 1 },
    metricLabel: { en: 'Recall@5, dense vs hybrid retrieval, 52 test questions', th: 'Recall@5 ของ dense เทียบกับ hybrid คำถามทดสอบ 52 ข้อ' },
    diagram: 'retrieval',
    mine: [
      { en: 'Retrieval (team Track B): chunking, dense and keyword search, reranking.', th: 'ส่วน retrieval (Track B ของทีม): chunking, ค้นแบบ dense และ keyword, reranking' },
      { en: 'Question answering, evaluation and safety (Track C): citation checks and guardrails.', th: 'ส่วนตอบคำถาม ประเมินผล และความปลอดภัย (Track C): ตรวจ citation และ guardrails' },
      { en: 'Corpus cleanup and OCR review for the guideline documents.', th: 'ช่วยทำความสะอาด corpus และตรวจ OCR ของเอกสารแนวปฏิบัติ' },
    ],
    team: [
      { en: 'A teammate led the dataset and the gold answers.', th: 'เพื่อนร่วมทีมนำการสร้างชุดข้อมูลและคำตอบอ้างอิง' },
      { en: 'Teammates checked the gold answers against the source documents.', th: 'เพื่อนร่วมทีมตรวจคำตอบอ้างอิงเทียบกับเอกสารต้นฉบับ' },
    ],
    decisions: [
      {
        title: { en: 'Parent-child chunks', th: 'Parent-child chunk' },
        body: {
          en: 'Retrieval matches 128-token passages and returns the 512-token chunk around each match, so the model sees the text surrounding the hit.',
          th: 'ค้นด้วยช่วง 128 token แล้วคืน chunk 512 token ที่ครอบช่วงนั้นอยู่ เพื่อให้โมเดลเห็นข้อความรอบ ๆ ที่ค้นเจอ',
        },
      },
      {
        title: { en: 'Keyword search next to dense retrieval', th: 'ใช้ keyword search คู่กับ dense' },
        body: {
          en: 'Dense retrieval (bge-m3) was combined with BM25 over character 3-grams, because Thai has no spaces between words. A reranker was tested on top as a separate step.',
          th: 'รวม dense retrieval (bge-m3) กับ BM25 แบบ character 3-gram เพราะภาษาไทยไม่มีช่องว่างระหว่างคำ และทดสอบ reranker เป็นอีกขั้นหนึ่ง',
        },
      },
      {
        title: { en: 'Three workflows on the same questions', th: 'สาม workflow บนคำถามชุดเดียวกัน' },
        body: {
          en: 'The team ran a fixed pipeline, a LangGraph workflow and a ReAct agent on the same questions, and built a local web demo for manual checks.',
          th: 'ทีมรัน fixed pipeline, LangGraph และ ReAct agent บนคำถามชุดเดียวกัน และสร้างเดโมเว็บบนเครื่องไว้ตรวจด้วยมือ',
        },
      },
    ],
    result: {
      en: 'On 52 answerable test questions, Recall@5 was 80.8% for dense, 88.5% for hybrid and 91.3% for hybrid with reranking. Dense and hybrid both used parent-child chunks already, so the gain comes from adding keyword search.',
      th: 'บนคำถามทดสอบที่ตอบได้ 52 ข้อ Recall@5 ของ dense เท่ากับ 80.8% ของ hybrid 88.5% และของ hybrid พร้อม reranker 91.3% ทั้ง dense และ hybrid ใช้ parent-child chunk อยู่แล้ว ผลที่เพิ่มจึงมาจากการเพิ่ม keyword search',
    },
    chart: 'recall',
    limits: {
      en: 'The test set is small. Recall@5 only says whether the right passage was retrieved, not whether the answer was right, and an LLM judged the answers. Chunk sizes were picked on pilot data, so the test set does not show parent-child chunks beating fixed-size ones. There is no clinical validation and the system is not meant for patient care. All figures come from the team repository.',
      th: 'ชุดทดสอบมีขนาดเล็ก Recall@5 บอกแค่ว่าดึงย่อหน้าที่ถูกต้องมาได้หรือไม่ ไม่ได้บอกว่าคำตอบถูก และคำตอบถูกตัดสินโดย LLM ขนาด chunk เลือกจากข้อมูลนำร่อง ชุดทดสอบจึงไม่ได้แสดงว่า parent-child ชนะ fixed-size ไม่มีการตรวจสอบทางคลินิกและระบบไม่ได้ไว้ใช้กับผู้ป่วยจริง ตัวเลขทั้งหมดมาจาก repository ของทีม',
    },
    tools: ['Python', 'LangGraph', 'bge-m3', 'BM25', 'Typhoon'],
    link: { href: 'https://github.com/Chaiporn2005/thai-ncd-guideline-qa', label: { en: 'Team repository on GitHub', th: 'Repository ของทีมบน GitHub' } },
  },
  {
    slug: 'merchant-lending',
    visible: true,
    evidence: 'E002',
    title: 'Merchant Lending Platform',
    year: '2026',
    icon: 'store',
    kind: { en: 'Team prototype, NTT DATA Digital Innovation Challenge', th: 'ต้นแบบของทีม NTT DATA Digital Innovation Challenge' },
    role: {
      en: 'I did the merchant analysis and the business plan, and built part of the app.',
      th: 'ผมวิเคราะห์กลุ่มร้านค้า เขียนแผนธุรกิจ และพัฒนาแอปบางส่วน',
    },
    context: {
      en: 'Small merchants without formal income records struggle to get loans, and lenders have little evidence to assess them. The team built a lending prototype around that gap.',
      th: 'ร้านค้ารายย่อยที่ไม่มีเอกสารรายได้ขอสินเชื่อได้ยาก และผู้ให้กู้มีหลักฐานน้อยในการประเมิน ทีมสร้างต้นแบบสินเชื่อเพื่อปิดช่องว่างนี้',
    },
    metric: { kind: 'text', text: 'Top 24' },
    metricLabel: { en: 'Finalist, NTT DATA Digital Innovation Challenge 2026', th: 'เข้ารอบสุดท้าย NTT DATA Digital Innovation Challenge 2026' },
    diagram: 'lending',
    mine: [
      { en: 'Business side: analyzed the target merchants and the gaps in existing lending, then developed the business plan.', th: 'ด้านธุรกิจ: วิเคราะห์กลุ่มร้านค้าเป้าหมายและช่องว่างของกระบวนการสินเชื่อเดิม แล้วจัดทำแผนธุรกิจ' },
      { en: 'Mobile loan application flows, daily QR-sales settlement and payment recovery.', th: 'flow การขอสินเชื่อบนมือถือ การ settlement ยอดขาย QR รายวัน และการติดตามชำระเงิน' },
      { en: 'Python document-review services, and a LangGraph prototype that checks balance continuity across bank statements and keeps a review trace.', th: 'บริการตรวจเอกสารด้วย Python และต้นแบบ LangGraph ที่ตรวจความต่อเนื่องของยอดคงเหลือในใบ statement พร้อมเก็บ trace การตรวจ' },
    ],
    team: [
      { en: 'Teammates built the rest of the system, including the bank and merchant back-end services and the back office.', th: 'เพื่อนร่วมทีมพัฒนาส่วนอื่นของระบบ รวมถึงบริการหลังบ้านของธนาคารและร้านค้า และ back office' },
    ],
    decisions: [
      {
        title: { en: 'Repayment from daily QR sales', th: 'หักชำระคืนจากยอดขาย QR รายวัน' },
        body: {
          en: 'Repayment is taken from the merchant’s daily QR sales, which also gives the lender a running record of income.',
          th: 'การชำระคืนถูกหักจากยอดขาย QR รายวันของร้านค้า ซึ่งทำให้ผู้ให้กู้มีบันทึกรายได้ต่อเนื่องไปด้วย',
        },
      },
      {
        title: { en: 'Staff make the call', th: 'เจ้าหน้าที่เป็นผู้ตัดสิน' },
        body: {
          en: 'The document-review service prepares evidence and a review trace for lending staff. It never approves or rejects a loan.',
          th: 'บริการตรวจเอกสารเตรียมหลักฐานและ trace การตรวจให้เจ้าหน้าที่สินเชื่อ ระบบไม่อนุมัติหรือปฏิเสธสินเชื่อเอง',
        },
      },
    ],
    result: {
      en: 'The team reached the Top 24 finalist round and had a working demo. I have no measured business or model results to report.',
      th: 'ทีมเข้ารอบ 24 ทีมสุดท้ายและมีเดโมที่ใช้งานได้ ผมยังไม่มีผลลัพธ์เชิงตัวเลขทางธุรกิจหรือโมเดลที่จะรายงาน',
    },
    limits: {
      en: 'This is a prototype on synthetic data. It has had no production use, no real money and no live model acceptance, and the LangGraph workflow is a prototype too.',
      th: 'เป็นต้นแบบที่ใช้ข้อมูลสังเคราะห์ ไม่เคยใช้งานจริง ไม่มีเงินจริง และไม่ผ่านการยอมรับโมเดลในการใช้งานจริง workflow LangGraph ก็เป็นเพียงต้นแบบ',
    },
    tools: ['Flutter', 'Python', 'LangGraph'],
    privateNote: {
      en: 'The source repository is private, so there is no code link.',
      th: 'repository ของโปรเจกต์เป็น private จึงไม่มีลิงก์โค้ด',
    },
  },
  {
    slug: 'mango-llm-serving',
    visible: true,
    evidence: 'E004',
    title: 'Mango LLM Serving',
    year: '2026',
    icon: 'gauge',
    kind: { en: 'Team project, performance analysis', th: 'โปรเจกต์ทีม วิเคราะห์ประสิทธิภาพ' },
    role: {
      en: 'I worked out where the A100 was the bottleneck and proposed the settings. The team built and tuned the final setup.',
      th: 'ผมวิเคราะห์ว่าคอขวดของ A100 อยู่ตรงไหนและเสนอค่าตั้ง ทีมเป็นผู้พัฒนาและปรับค่าสุดท้าย',
    },
    context: {
      en: 'Serve an LLM on one NVIDIA A100 (40 GB) so that requests meet their latency target while using as little energy as possible.',
      th: 'ให้บริการ LLM บน NVIDIA A100 (40 GB) หนึ่งตัว ให้ request ผ่านเป้า latency โดยใช้พลังงานน้อยที่สุด',
    },
    metric: { kind: 'multiplier', value: 3.64, decimals: 2 },
    metricLabel: { en: 'On-time requests per joule vs the BF16 baseline (team result)', th: 'on-time requests ต่อ joule เทียบ baseline BF16 (ผลของทีม)' },
    diagram: 'tokens',
    mine: [
      { en: 'Analyzed prefill bottlenecks and the hardware memory limits to decide which experiments to run.', th: 'วิเคราะห์คอขวดของ prefill และข้อจำกัดหน่วยความจำฮาร์ดแวร์ เพื่อเลือกว่าจะทดลองอะไร' },
      { en: 'Proposed batch token budgets, a prefill limit for long prompts, and a thinking-token budget that leaves room for the final answer.', th: 'เสนอ batch token budget, ขีดจำกัด prefill สำหรับ prompt ยาว และ thinking-token budget ที่เผื่อพื้นที่ไว้ตอบ' },
      { en: 'Researched and proposed quantization approaches.', th: 'ค้นคว้าและเสนอแนวทาง quantization' },
    ],
    team: [
      { en: 'The team implemented the INT8 quantizer, the scheduler and adaptive speculative decoding, and chose the final settings.', th: 'ทีมเขียน INT8 quantizer, scheduler และ adaptive speculative decoding และเลือกค่าสุดท้าย' },
    ],
    decisions: [
      {
        title: { en: 'Token budgets from the memory limit', th: 'ตั้ง token budget จากขีดจำกัดหน่วยความจำ' },
        body: {
          en: 'Batch size and prompt length are capped by the A100’s memory, so I proposed budgets that start from that limit instead of a default value.',
          th: 'ขนาด batch และความยาว prompt ถูกจำกัดด้วยหน่วยความจำของ A100 ผมจึงเสนอ budget ที่เริ่มจากขีดจำกัดนั้น ไม่ใช่ค่าเริ่มต้น',
        },
      },
      {
        title: { en: 'Room left for the final answer', th: 'เหลือที่ไว้สำหรับคำตอบสุดท้าย' },
        body: {
          en: 'A reasoning model can spend its whole token allowance thinking. A thinking-token budget makes sure space is left for the answer.',
          th: 'โมเดลแบบ reasoning อาจใช้ token หมดไปกับการคิด thinking-token budget ทำให้เหลือที่ไว้สำหรับคำตอบเสมอ',
        },
      },
    ],
    result: {
      en: 'The team’s final setup met the latency target on all 300 benchmark requests and reached 3.64x the on-time requests per joule of the BF16 baseline at a 400 W power limit.',
      th: 'ค่าสุดท้ายของทีมผ่านเป้า latency ครบทั้ง 300 request และได้ on-time requests ต่อ joule เป็น 3.64 เท่าของ baseline BF16 ที่ power limit 400 W',
    },
    limits: {
      en: 'The 3.64x figure measures energy efficiency, not latency speed-up. It is the team’s result and cannot be credited to my proposals alone. All figures come from the team repository.',
      th: 'ตัวเลข 3.64 เท่าวัดประสิทธิภาพพลังงาน ไม่ใช่ความเร็ว latency เป็นผลของทีมและไม่ได้มาจากข้อเสนอของผมเพียงอย่างเดียว ตัวเลขทั้งหมดมาจาก repository ของทีม',
    },
    tools: ['vLLM', 'INT8 W8A8', 'Speculative decoding', 'NVIDIA A100'],
    link: { href: 'https://github.com/Up2mEz/Mango-Optimization', label: { en: 'Team repository on GitHub', th: 'Repository ของทีมบน GitHub' } },
  },
];

export const visibleProjects = projects.filter((p) => p.visible);
export const getProject = (slug: string) => visibleProjects.find((p) => p.slug === slug);
export const nextProject = (slug: string): Project | undefined => {
  const i = visibleProjects.findIndex((p) => p.slug === slug);
  return visibleProjects[(i + 1) % visibleProjects.length];
};
export const projectUsingTool = (tool: string) => visibleProjects.find((p) => p.tools.includes(tool));
