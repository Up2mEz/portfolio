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
  {
    slug: 'parking-guidance',
    visible: true,
    evidence: 'E009',
    title: 'Car Parking Guidance',
    year: '2024',
    icon: 'car',
    kind: { en: 'Computer vision project', th: 'โปรเจกต์ computer vision' },
    role: {
      en: 'Detects free and occupied parking spaces from CCTV, with a FastAPI backend and a Streamlit dashboard.',
      th: 'ตรวจจับช่องจอดว่างและไม่ว่างจากภาพ CCTV พร้อม backend FastAPI และ dashboard Streamlit',
    },
    context: {
      en: 'A camera sees the lot, and the system has to say which spaces are free. Raw detector output flips between frames, so a status shown to a driver would flicker.',
      th: 'กล้องมองเห็นลานจอด และระบบต้องบอกว่าช่องไหนว่าง แต่ผลดิบจาก detector เปลี่ยนไปมาในแต่ละเฟรม สถานะที่แสดงให้คนขับเห็นจึงจะกะพริบ',
    },
    metric: { kind: 'text', text: '3 filters' },
    metricLabel: { en: 'Gamma correction, debounce and hysteresis against flicker', th: 'gamma correction, debounce และ hysteresis เพื่อลดการกะพริบ' },
    diagram: 'parking',
    mine: [
      { en: 'Occupancy detection with YOLOv8, OpenCV and PyTorch.', th: 'ตรวจจับการจอดด้วย YOLOv8, OpenCV และ PyTorch' },
      { en: 'FastAPI backend and a Streamlit dashboard for monitoring.', th: 'backend FastAPI และ dashboard Streamlit สำหรับติดตามสถานะ' },
      { en: 'Image and post-processing steps to keep each space’s status stable.', th: 'ขั้นตอนปรับภาพและประมวลผลหลังตรวจจับ เพื่อให้สถานะของแต่ละช่องนิ่ง' },
    ],
    team: [],
    decisions: [
      {
        title: { en: 'Hold the status before changing it', th: 'ค้างสถานะไว้ก่อนเปลี่ยน' },
        body: {
          en: 'A space only changes state after the detector agrees for several frames (debounce), and it needs a stronger signal to flip back than to flip once (hysteresis).',
          th: 'ช่องจอดเปลี่ยนสถานะเมื่อ detector ให้ผลตรงกันหลายเฟรม (debounce) และต้องการสัญญาณที่แรงกว่าเดิมจึงจะเปลี่ยนกลับ (hysteresis)',
        },
      },
      {
        title: { en: 'Fix the image before the model', th: 'ปรับภาพก่อนเข้าโมเดล' },
        body: {
          en: 'Gamma correction evens out dark and bright frames so the detector sees more consistent input.',
          th: 'gamma correction ปรับเฟรมมืดและสว่างให้สม่ำเสมอ detector จึงได้ภาพนำเข้าที่คงที่ขึ้น',
        },
      },
    ],
    result: {
      en: 'A working detector, API and dashboard pipeline. The code is public.',
      th: 'ได้ pipeline ที่ทำงานได้ตั้งแต่ detector, API ไปจนถึง dashboard โค้ดเปิดสาธารณะ',
    },
    limits: {
      en: 'I have not measured accuracy or frame rate, so this page gives no such numbers. The repository README is still a template.',
      th: 'ผมยังไม่ได้วัด accuracy หรือ frame rate หน้านี้จึงไม่มีตัวเลขเหล่านั้น README ของ repository ยังเป็นเทมเพลต',
    },
    tools: ['YOLO', 'OpenCV', 'PyTorch', 'FastAPI', 'Streamlit'],
    link: { href: 'https://github.com/Up2mEz/ComVision', label: { en: 'Code on GitHub', th: 'โค้ดบน GitHub' } },
  },
  {
    slug: 'edge-ai-vehicles',
    visible: true,
    evidence: 'E007',
    title: 'Edge-AI Vehicle Detection',
    year: '2026',
    icon: 'chip',
    kind: { en: 'Hackathon, computer vision', th: 'แฮกกาธอน computer vision' },
    role: {
      en: 'Shrank a vehicle detector to run in real time on a Jetson Nano. 3rd place at the Super AI SS6 edge-AI hackathon.',
      th: 'ย่อ detector รถยนต์ให้ทำงานแบบ real time บน Jetson Nano ได้อันดับ 3 ในแฮกกาธอน edge-AI ของ Super AI SS6',
    },
    context: {
      en: 'Detect and classify vehicles for intelligent transport on an NVIDIA Jetson Nano, where memory and compute are tight.',
      th: 'ตรวจจับและจำแนกรถยนต์สำหรับระบบขนส่งอัจฉริยะบน NVIDIA Jetson Nano ที่หน่วยความจำและกำลังประมวลผลจำกัด',
    },
    metric: { kind: 'text', text: '3rd place' },
    metricLabel: { en: 'Edge-AI for Intelligent Transport Systems Hackathon, 2026', th: 'Edge-AI for Intelligent Transport Systems Hackathon ปี 2026' },
    diagram: 'distill',
    mine: [
      { en: 'Optimized lightweight models (YOLO26n, MobileNet-v3-small) for real-time detection on the Jetson Nano.', th: 'ปรับโมเดลขนาดเล็ก (YOLO26n, MobileNet-v3-small) ให้ตรวจจับแบบ real time บน Jetson Nano' },
      { en: 'Tried ConvNeXt image embeddings for vehicle classification and retrieval.', th: 'ทดลอง ConvNeXt image embeddings สำหรับจำแนกและค้นหารถยนต์' },
      { en: 'Applied knowledge distillation from YOLO26x to YOLO26n.', th: 'ทำ knowledge distillation จาก YOLO26x ไปยัง YOLO26n' },
    ],
    team: [],
    decisions: [
      {
        title: { en: 'Teach a small model with a large one', th: 'ให้โมเดลใหญ่สอนโมเดลเล็ก' },
        body: {
          en: 'The small YOLO26n learns from the larger YOLO26x’s outputs, which aims to raise its accuracy without slowing inference.',
          th: 'YOLO26n ที่เล็กเรียนจากผลลัพธ์ของ YOLO26x ที่ใหญ่กว่า เพื่อเพิ่มความแม่นยำโดยไม่ทำให้ inference ช้าลง',
        },
      },
    ],
    result: {
      en: 'The project placed 3rd at the hackathon.',
      th: 'โปรเจกต์ได้อันดับ 3 ในแฮกกาธอน',
    },
    limits: {
      en: 'There is no public repository for this project yet, and I have not published accuracy or latency numbers, so none appear here.',
      th: 'โปรเจกต์นี้ยังไม่มี repository สาธารณะ และผมยังไม่ได้เผยแพร่ตัวเลข accuracy หรือ latency จึงไม่แสดงตัวเลขใด',
    },
    tools: ['YOLO', 'PyTorch', 'MobileNet', 'ConvNeXt', 'NVIDIA Jetson Nano'],
  },
  {
    slug: 'kaggle-tabular',
    visible: true,
    evidence: 'E017',
    title: 'Kaggle: tabular ML',
    year: '2026',
    icon: 'chart',
    kind: { en: 'Individual competitions', th: 'การแข่งขันรายบุคคล' },
    role: {
      en: 'Heart disease risk, ad click rate and sleep-stage classification. I set the validation and chose the models, and AI wrote much of the code.',
      th: 'ทำนายความเสี่ยงโรคหัวใจ อัตราคลิกโฆษณา และจำแนกระยะการนอน ผมกำหนดวิธี validate กับเลือกโมเดล โดยใช้ AI ช่วยเขียนโค้ดส่วนใหญ่',
    },
    context: {
      en: 'Super AI Engineer Season 6 (Level 2) ran individual Kaggle competitions of about five hours each. Three were tabular or sensor data: a survey with 8% positives, an ad-click log, and wearable signals.',
      th: 'Super AI Engineer Season 6 (Level 2) จัดแข่ง Kaggle รายบุคคลครั้งละประมาณห้าชั่วโมง สามงานเป็นข้อมูลตารางหรือเซนเซอร์ ได้แก่ แบบสำรวจที่มี positive 8% log การคลิกโฆษณา และสัญญาณจากอุปกรณ์สวมใส่',
    },
    metric: { kind: 'text', text: 'F2 0.54' },
    metricLabel: { en: 'Heart disease, private leaderboard (8% positive class)', th: 'โรคหัวใจ private leaderboard (positive class 8%)' },
    diagram: 'validation',
    mine: [
      { en: 'Heart disease: chose F2 as the target metric, searched the decision threshold, and compared 17 features against the top 10.', th: 'โรคหัวใจ: ใช้ F2 เป็น metric ค้น decision threshold และเปรียบเทียบ 17 feature กับ top-10' },
      { en: 'Ad click rate: split by time rather than at random, and engineered environment features.', th: 'อัตราคลิกโฆษณา: แบ่ง train/validation ตามเวลาแทนการสุ่ม และสร้าง feature ของสภาพแวดล้อม' },
      { en: 'Sleep stage: engineered signal features (frequency bands, heart-rate variability) plus context from neighboring segments.', th: 'ระยะการนอน: สร้าง feature จากสัญญาณ (ย่านความถี่, heart-rate variability) และบริบทจาก segment ข้างเคียง' },
    ],
    team: [],
    decisions: [
      {
        title: { en: 'Threshold matters under 8% positives', th: 'threshold สำคัญเมื่อ positive มีแค่ 8%' },
        body: {
          en: 'Some boosted models predicted no positives at the default threshold and scored F2 near zero. Searching the threshold on a stratified validation split fixed that.',
          th: 'โมเดล boosting บางตัวไม่ทำนาย positive เลยที่ threshold เริ่มต้น จึงได้ F2 ใกล้ศูนย์ การค้น threshold บน validation แบบ stratified แก้ปัญหานี้',
        },
      },
      {
        title: { en: 'Validate in the order the data arrives', th: 'validate ตามลำดับที่ข้อมูลเข้ามา' },
        body: {
          en: 'For ad clicks, sorting by timestamp and holding out the latest 20% keeps the future out of training.',
          th: 'สำหรับโจทย์คลิกโฆษณา เรียงตาม timestamp แล้วกันข้อมูล 20% ล่าสุดไว้ validate เพื่อไม่ให้ข้อมูลอนาคตเข้าไปตอน train',
        },
      },
    ],
    result: {
      en: 'Heart disease scored F2 0.5393 on validation and 0.5445 on the private leaderboard, so the gap was small. The ad-click model reached a normalized cross-entropy of 0.900, where below 1 beats guessing the average click rate. Sleep stage scored weighted F1 0.481.',
      th: 'โรคหัวใจได้ F2 0.5393 บน validation และ 0.5445 บน private leaderboard ห่างกันน้อย โมเดลคลิกโฆษณาได้ normalized cross-entropy 0.900 โดยค่าต่ำกว่า 1 ดีกว่าการเดาด้วยอัตราคลิกเฉลี่ย ส่วนระยะการนอนได้ weighted F1 0.481',
    },
    limits: {
      en: 'AI wrote much of the code, so what I can vouch for is the setup and the decisions. The sleep-stage validation shuffled segments instead of grouping by person, so its scores may be optimistic. Scores come from Kaggle, and I did not rerun the notebooks.',
      th: 'AI เขียนโค้ดส่วนใหญ่ สิ่งที่ผมรับรองได้คือการตั้งโจทย์และการตัดสินใจ validation ของระยะการนอนสลับ segment แบบสุ่มโดยไม่จัดกลุ่มตามคน คะแนนจึงอาจสูงกว่าจริง คะแนนมาจาก Kaggle และผมไม่ได้รัน notebook ซ้ำ',
    },
    tools: ['Python', 'AutoGluon', 'CatBoost', 'scikit-learn', 'LightGBM'],
  },
];

export const visibleProjects = projects.filter((p) => p.visible);
export const getProject = (slug: string) => visibleProjects.find((p) => p.slug === slug);
export const nextProject = (slug: string): Project | undefined => {
  const i = visibleProjects.findIndex((p) => p.slug === slug);
  return visibleProjects[(i + 1) % visibleProjects.length];
};
export const projectUsingTool = (tool: string) => visibleProjects.find((p) => p.tools.includes(tool));
