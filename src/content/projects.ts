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
    images: [
      {
        src: '/projects/ncd-answer.jpg',
        width: 1150,
        height: 782,
        cover: true,
        span: 'half',
        alt: { en: 'A Thai answer about blood pressure targets in three bullets, each tagged with the source page', th: 'คำตอบเรื่องค่าความดันเป้าหมายสามข้อ แต่ละข้อมีป้ายเลขหน้าของเอกสารต้นทาง' },
        caption: { en: 'The demo in use. Each point in the answer carries the page it came from.', th: 'หน้าเดโม แต่ละข้อในคำตอบมีเลขหน้าของเอกสารที่ใช้ตอบ' },
      },
      {
        src: '/projects/ncd-refuse.jpg',
        width: 930,
        height: 417,
        span: 'half',
        alt: { en: 'The demo refuses a message that asks it to ignore its instructions', th: 'หน้าเดโมปฏิเสธข้อความที่สั่งให้ละเลยคำสั่งเดิม' },
        caption: { en: 'A prompt injection is refused before it reaches the model.', th: 'คำสั่งแฝงถูกปฏิเสธก่อนส่งถึงโมเดล' },
      },
      {
        src: '/projects/ncd-path.jpg',
        width: 962,
        height: 208,
        alt: { en: 'Five steps from checking the question to checking the answer, all passed', th: 'เส้นทางห้าขั้น ตั้งแต่ตรวจคำถามจนถึงตรวจคำตอบ ผ่านทุกขั้น' },
        caption: { en: 'The path of one answer: check the question, retrieve, answer, check each point, check the answer.', th: 'เส้นทางของหนึ่งคำตอบ: ตรวจคำถาม ค้นหลักฐาน ตอบ ตรวจทีละข้อ และตรวจคำตอบ' },
      },
    ],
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
    images: [
      {
        src: '/projects/lending-home.jpg',
        width: 708,
        height: 1042,
        cover: true,
        span: 'third',
        alt: { en: 'App home for a merchant with sales waiting to settle and buttons to receive or pay by QR', th: 'หน้าแรกของร้านค้า แสดงยอดขายที่รอโอน และปุ่มรับเงินกับสแกนจ่าย' },
        caption: { en: 'Merchant home. QR sales settle once a day.', th: 'หน้าแรกของร้านค้า ยอดขาย QR ตัดรอบวันละครั้ง' },
      },
      {
        src: '/projects/lending-onboarding.jpg',
        width: 708,
        height: 1042,
        span: 'third',
        alt: { en: 'Account steps for phone number, personal details and identity check', th: 'ขั้นตอนเปิดบัญชี: เบอร์โทรศัพท์ ข้อมูลส่วนตัว และยืนยันตัวตน' },
        caption: { en: 'Identity steps before a loan request.', th: 'ยืนยันตัวตนทีละขั้นก่อนยื่นคำขอ' },
      },
      {
        src: '/projects/lending-requests.jpg',
        width: 708,
        height: 1042,
        cover: true,
        span: 'third',
        alt: { en: 'Loan request list with one request approved by staff', th: 'รายการคำขอสินเชื่อ มีหนึ่งคำขอที่เจ้าหน้าที่อนุมัติแล้ว' },
        caption: { en: 'Loan requests. Staff give the final decision on each one.', th: 'คำขอสินเชื่อ เจ้าหน้าที่เป็นผู้ตัดสินผลทุกคำขอ' },
      },
    ],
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
    slug: 'flood-readiness',
    visible: true,
    evidence: 'E011',
    title: 'Flood Readiness Copilot',
    year: '2026',
    icon: 'waves',
    kind: { en: 'Solo prototype, Codex Meetup Bangkok', th: 'ต้นแบบที่ทำคนเดียว Codex Meetup Bangkok' },
    role: {
      en: 'A web prototype for testing a district’s flood plan before the water comes. I built it alone.',
      th: 'เว็บต้นแบบสำหรับลองแผนรับมือน้ำท่วมของอำเภอก่อนเกิดเหตุ ผมทำคนเดียว',
    },
    context: {
      en: 'A plan can list enough boats and still fail, because boats also need qualified operators, fuel and a place to launch. The prototype checks what a district can really send out when something goes wrong.',
      th: 'แผนอาจมีเรือครบตามบัญชีแต่ใช้จริงไม่ได้ เพราะเรือต้องมีคนขับที่ผ่านเกณฑ์ เชื้อเพลิง และจุดลงเรือด้วย ต้นแบบนี้ช่วยดูว่าเมื่อเกิดเหตุ อำเภอส่งทีมออกไปได้จริงกี่ทีม',
    },
    metric: { kind: 'text', text: '2nd place' },
    metricLabel: { en: 'Codex Meetup Bangkok 2026, community vote among 10 teams', th: 'Codex Meetup Bangkok ปี 2026 จากคะแนนโหวต 10 ทีม' },
    mine: [
      { en: 'The whole prototype: the idea, the interface and the capacity rules.', th: 'ทำทั้งต้นแบบ ตั้งแต่แนวคิด หน้าจอ ไปจนถึงกฎคำนวณกำลังที่มี' },
      { en: 'Eight scenarios to test the plan against, such as the main bridge closing or a shelter being cut off.', th: 'สถานการณ์ให้ลองแปดแบบ เช่น สะพานหลักใช้ไม่ได้ หรือเข้าถึงศูนย์พักพิงไม่ได้' },
    ],
    team: [],
    decisions: [
      {
        title: { en: 'Count teams by the scarcest part', th: 'นับทีมจากสิ่งที่ขาดที่สุด' },
        body: {
          en: 'In the bridge scenario the district has 8 boats but 5 qualified operators, so the prototype counts 5 teams. The scenario needs 6, which leaves a gap of 1.',
          th: 'ในสถานการณ์สะพานขาด อำเภอมีเรือ 8 ลำแต่มีคนขับที่ผ่านเกณฑ์ 5 คน ระบบจึงนับเป็น 5 ทีม สถานการณ์นี้ต้องใช้ 6 ทีม จึงขาดอีก 1 ทีม',
        },
      },
      {
        title: { en: 'Unconfirmed help does not count', th: 'ความช่วยเหลือที่ยังไม่ยืนยัน ไม่นับ' },
        body: {
          en: 'Teams from outside the district stay in a separate column until someone confirms them.',
          th: 'ทีมจากนอกอำเภอแยกไว้อีกช่องหนึ่ง จนกว่าจะมีคนยืนยันว่ามาได้',
        },
      },
    ],
    result: {
      en: 'It came 2nd among 10 teams, ranked by community vote. It has not been tested with a real district.',
      th: 'ได้อันดับ 2 จาก 10 ทีมด้วยคะแนนโหวต ยังไม่เคยทดลองกับอำเภอจริง',
    },
    images: [
      {
        src: '/projects/flood-stress-test.jpg',
        width: 1600,
        height: 810,
        cover: '/projects/flood-card.jpg',
        alt: { en: 'Stress test for a bridge failure: 6 teams required, 8 boats ready, 5 qualified operators, a gap of 1', th: 'หน้าทดสอบสถานการณ์สะพานขาด ต้องใช้ 6 ทีม เรือพร้อม 8 ลำ คนขับที่ผ่านเกณฑ์ 5 คน ขาด 1 ทีม' },
        caption: { en: 'Testing the plan against a bridge failure. All data is made up for the demo.', th: 'ลองแผนกับสถานการณ์สะพานขาด ข้อมูลทั้งหมดสมมติขึ้นเพื่อเดโม' },
      },
      {
        src: '/projects/flood-resources.jpg',
        width: 1600,
        height: 950,
        alt: { en: 'Resource list with local, confirmed and potential teams counted separately', th: 'รายการทรัพยากร แยกนับทีมในพื้นที่ ทีมที่ยืนยันแล้ว และทีมที่อาจมาช่วย' },
        caption: { en: 'Outside help is listed, and counted only after it is confirmed. The organizations are fictional.', th: 'ความช่วยเหลือจากภายนอกจะถูกนับเมื่อยืนยันแล้วเท่านั้น ชื่อหน่วยงานเป็นชื่อสมมติ' },
      },
    ],
    limits: {
      en: 'All data is fictional. Results come from rules written in the code, and the advice text in the demo was written in advance. The prototype does not call an AI model.',
      th: 'ข้อมูลทั้งหมดเป็นข้อมูลสมมติ ผลคำนวณมาจากกฎในโค้ด ส่วนข้อความคำแนะนำในเดโมเขียนไว้ล่วงหน้า ต้นแบบนี้ไม่ได้เรียกใช้โมเดล AI',
    },
    tools: ['React', 'TypeScript'],
  },
  {
    slug: 'parking-guidance',
    visible: true,
    evidence: 'E009',
    title: 'Car Parking Guidance',
    year: '2024',
    icon: 'car',
    kind: { en: 'Team project, computer vision', th: 'โปรเจกต์ทีม computer vision' },
    role: {
      en: 'Finds free and occupied spaces in an outdoor lot from a camera above, with a FastAPI backend and a Streamlit dashboard.',
      th: 'หาช่องจอดว่างและไม่ว่างในลานจอดกลางแจ้งจากกล้องมุมสูง พร้อม backend FastAPI และ dashboard Streamlit',
    },
    context: {
      en: 'A course project by team VisionCraft. Drivers lose time circling for a space, and in-ground sensors are expensive. The team used a few ordinary cameras and a computer instead, and tested on an outdoor lot beside the faculty building.',
      th: 'โปรเจกต์วิชาของทีม VisionCraft คนขับเสียเวลาวนหาที่จอด และเซนเซอร์ฝังพื้นมีต้นทุนสูง ทีมจึงใช้กล้องธรรมดาไม่กี่ตัวกับคอมพิวเตอร์แทน และทดสอบที่ลานจอดกลางแจ้งข้างตึกคณะ',
    },
    metric: { kind: 'range', from: 91.7, to: 94.2, unit: '%', decimals: 1 },
    metricLabel: { en: 'Recall on occupied spaces, before and after preprocessing (team’s manual test)', th: 'Recall ของช่องที่มีรถ ก่อนและหลังทำ preprocessing (การทดสอบด้วยมือของทีม)' },
    diagram: 'parking',
    mine: [
      { en: 'I built the whole system. Occupancy detection uses YOLOv8, OpenCV and PyTorch.', th: 'ผมทำทั้งระบบ ส่วนตรวจจับการจอดใช้ YOLOv8, OpenCV และ PyTorch' },
      { en: 'FastAPI backend and a Streamlit dashboard for monitoring.', th: 'backend FastAPI และ dashboard Streamlit สำหรับติดตามสถานะ' },
      { en: 'Image and post-processing steps to keep each space’s status stable.', th: 'ขั้นตอนปรับภาพและประมวลผลหลังตรวจจับ เพื่อให้สถานะของแต่ละช่องนิ่ง' },
    ],
    team: [
      { en: 'A course project presented as a team of three, VisionCraft.', th: 'เป็นโปรเจกต์วิชาที่นำเสนอในนามทีม VisionCraft สามคน' },
    ],
    decisions: [
      {
        title: { en: 'Clean the image before detecting', th: 'ปรับภาพก่อนตรวจจับ' },
        body: {
          en: 'Each frame goes through white balance, contrast equalization (CLAHE), gamma 1.2, brightness smoothing and light sharpening. Dark and bright frames then look alike to the detector.',
          th: 'ทุกเฟรมผ่านการปรับ white balance, ปรับ contrast (CLAHE), gamma 1.2, ทำความสว่างให้เรียบ และเพิ่มความคมเล็กน้อย เพื่อให้ detector เห็นเฟรมมืดกับสว่างใกล้เคียงกัน',
        },
      },
      {
        title: { en: 'Two rules decide “occupied”', th: 'สองกฎตัดสินว่า "มีรถ"' },
        body: {
          en: 'A space is occupied if a car’s center sits inside its polygon, or if the car covers more than about a quarter of it. A higher threshold cuts false alarms but misses more cars. A car that covers two spaces is flagged as badly parked.',
          th: 'ช่องจอดนับว่ามีรถเมื่อจุดกึ่งกลางรถอยู่ในพื้นที่ช่อง หรือรถทับช่องเกินประมาณหนึ่งในสี่ ถ้าตั้ง threshold สูงจะแจ้งผิดน้อยลงแต่พลาดรถมากขึ้น รถที่คร่อมสองช่องจะถูกติดธงว่าจอดไม่เรียบร้อย',
        },
      },
      {
        title: { en: 'Hold, then require agreement', th: 'ค้างสถานะ แล้วรอให้ผลตรงกัน' },
        body: {
          en: 'If a car vanishes for a frame or two, the space stays occupied for 0.8 seconds. The status only changes after a 7-frame window agrees: 5 frames to occupied, 2 to free.',
          th: 'ถ้ารถหายไปหนึ่งหรือสองเฟรม ช่องยังนับว่ามีรถต่ออีก 0.8 วินาที สถานะเปลี่ยนเมื่อหน้าต่าง 7 เฟรมให้ผลตรงกัน คือ 5 เฟรมเพื่อเปลี่ยนเป็นมีรถ และ 2 เฟรมเพื่อเปลี่ยนเป็นว่าง',
        },
      },
      {
        title: { en: 'Draw the spaces by hand', th: 'วาดช่องจอดด้วยมือ' },
        body: {
          en: 'A small tool lets you click the corners of each space on a video frame and saves them as JSON, so the same code works on a new camera view.',
          th: 'เครื่องมือเล็ก ๆ ให้คลิกมุมของแต่ละช่องบนเฟรมวิดีโอแล้วบันทึกเป็น JSON โค้ดชุดเดียวกันจึงใช้กับมุมกล้องใหม่ได้',
        },
      },
    ],
    result: {
      en: 'In the team’s manual test, preprocessing raised accuracy from 93.9% to 95.4% and recall from 91.7% to 94.2%. Missed cars fell from 1,235 to 866, and precision stayed at about 98%. The dashboard shows free and occupied spaces and how long each car has been parked.',
      th: 'ในการทดสอบด้วยมือของทีม preprocessing ทำให้ accuracy เพิ่มจาก 93.9% เป็น 95.4% และ recall เพิ่มจาก 91.7% เป็น 94.2% จำนวนรถที่พลาดลดจาก 1,235 เหลือ 866 ส่วน precision คงที่ราว 98% dashboard แสดงช่องว่างและไม่ว่าง กับเวลาที่รถแต่ละคันจอดอยู่',
    },
    images: [
      {
        src: '/projects/parking-detection.jpg',
        width: 1026,
        height: 575,
        cover: true,
        alt: { en: 'Overhead view of an outdoor parking lot with detected cars boxed in blue and spaces outlined in red or green', th: 'ภาพมุมสูงของลานจอดกลางแจ้ง รถที่ตรวจจับได้มีกรอบสีฟ้า ช่องจอดมีเส้นสีแดงหรือเขียว' },
        caption: { en: 'Detection on the test lot. Red spaces are occupied, green are free.', th: 'ผลตรวจจับบนลานทดสอบ ช่องสีแดงมีรถ ช่องสีเขียวว่าง' },
      },
      {
        src: '/projects/parking-dashboard.jpg',
        width: 1140,
        height: 555,
        alt: { en: 'Streamlit dashboard listing 15 spaces, 8 occupied and 7 free, with a card for each space', th: 'dashboard Streamlit แสดง 15 ช่อง มีรถ 8 ช่อง ว่าง 7 ช่อง พร้อมการ์ดของแต่ละช่อง' },
        caption: { en: 'The Streamlit dashboard, with a card and a parked-time counter per space.', th: 'dashboard Streamlit มีการ์ดและตัวนับเวลาจอดของแต่ละช่อง' },
      },
    ],
    limits: {
      en: 'The test was one outdoor lot, filmed from above. The slides do not say how the test labels were made. Polygon spaces are sensitive to camera angle, shadow and light, and the setup suits a prototype rather than a large lot with many cameras. The slides list pixel-wise masks and edge inference as next steps.',
      th: 'ทดสอบที่ลานจอดกลางแจ้งหนึ่งแห่ง ถ่ายจากมุมสูง สไลด์ไม่ได้ระบุว่าสร้างป้ายกำกับสำหรับทดสอบอย่างไร ช่องแบบ polygon ไวต่อมุมกล้อง เงา และแสง และระบบนี้เหมาะกับต้นแบบ ไม่ใช่ลานจอดใหญ่ที่มีกล้องจำนวนมาก สไลด์ระบุ pixel-wise mask และ edge inference เป็นขั้นต่อไป',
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
    kind: { en: 'Team hackathon, computer vision', th: 'แฮกกาธอนแบบทีม computer vision' },
    role: {
      en: 'I built the vehicle detector and the brand classifier for CCTV running on Jetson Nano boards.',
      th: 'ผมทำโมเดลหารถและโมเดลแยกยี่ห้อ สำหรับกล้อง CCTV ที่ประมวลผลบน Jetson Nano',
    },
    context: {
      en: 'Ten CCTV cameras, two Jetson Nano boards and 68 hours. The system had to report each vehicle’s type, brand, color and direction, with all processing on the boards.',
      th: 'กล้อง CCTV 10 ตัว บอร์ด Jetson Nano 2 ตัว และเวลา 68 ชั่วโมง ระบบต้องบอกประเภท ยี่ห้อ สี และทิศทางของรถแต่ละคัน โดยประมวลผลบนบอร์ดเอง',
    },
    metric: { kind: 'text', text: '3rd place' },
    metricLabel: { en: 'Edge-AI for Intelligent Transport Systems Hackathon, 2026', th: 'Edge-AI for Intelligent Transport Systems Hackathon ปี 2026' },
    diagram: 'distill',
    mine: [
      { en: 'The YOLO26n vehicle detector, trained with knowledge distillation from YOLO26x.', th: 'โมเดลหารถ YOLO26n และการใช้ YOLO26x สอนด้วย knowledge distillation' },
      { en: 'The brand classifier. MobileNet was the final model.', th: 'โมเดลแยกยี่ห้อรถ ตัวสุดท้ายที่ใช้คือ MobileNet' },
    ],
    team: [
      { en: 'Team Pangpuriye collected 10,447 vehicle images across 35 brands. An LLM drafted the labels and people checked them.', th: 'ทีม Pangpuriye เก็บภาพรถ 10,447 ภาพ 35 ยี่ห้อ ให้ LLM ช่วยติดป้าย แล้วใช้คนตรวจซ้ำ' },
      { en: 'The team also wrote the color rules and tuned the pipeline for the board with frame skipping, TensorRT and GStreamer.', th: 'ทีมทำกฎแยกสี และปรับ pipeline ให้เบาลงด้วยการข้ามเฟรม TensorRT และ GStreamer' },
    ],
    decisions: [
      {
        title: { en: 'Pick the detector by measuring on the board', th: 'เลือก detector จากการวัดบนบอร์ดจริง' },
        body: {
          en: 'Five nano-size YOLO models ran on the Jetson Nano. YOLO26n was the fastest at 7.26 FPS, and the slowest, YOLO12n, reached 6.00.',
          th: 'ลองรัน YOLO รุ่นเล็กห้ารุ่นบน Jetson Nano YOLO26n เร็วที่สุดที่ 7.26 FPS ส่วน YOLO12n ช้าที่สุดที่ 6.00 FPS',
        },
      },
      {
        title: { en: 'Teach a small model with a large one', th: 'ให้โมเดลใหญ่สอนโมเดลเล็ก' },
        body: {
          en: 'The small YOLO26n learned from the outputs of the larger YOLO26x. It keeps its own size, so the board has no extra work.',
          th: 'YOLO26n เรียนจากผลลัพธ์ของ YOLO26x ที่ใหญ่กว่า โมเดลเล็กยังมีขนาดเท่าเดิม บอร์ดจึงไม่ต้องทำงานเพิ่ม',
        },
      },
    ],
    result: {
      en: 'The team placed 3rd. On the same test clip, the original YOLO26n counted 1 vehicle and the distilled one counted 6.',
      th: 'ทีมได้อันดับ 3 ในคลิปทดสอบเดียวกัน YOLO26n ตัวเดิมนับรถได้ 1 คัน ตัวที่ผ่าน distillation นับได้ 6 คัน',
    },
    images: [
      {
        src: '/projects/edge-gate.jpg',
        width: 520,
        height: 324,
        span: 'half',
        alt: { en: 'A dark red car at a gate, boxed and labeled car 0.99', th: 'รถสีแดงเข้มที่ทางเข้า มีกรอบและป้าย car 0.99' },
        caption: { en: 'YOLO26n on a CCTV frame. License plates are blurred.', th: 'ผลของ YOLO26n จากภาพกล้อง CCTV เบลอป้ายทะเบียนแล้ว' },
      },
      {
        src: '/projects/edge-side.jpg',
        width: 622,
        height: 388,
        cover: true,
        span: 'half',
        alt: { en: 'A gray sedan seen from the side, boxed and labeled car 0.96', th: 'รถเก๋งสีเทาด้านข้าง มีกรอบและป้าย car 0.96' },
        caption: { en: 'A second camera angle.', th: 'มุมกล้องอีกตัว' },
      },
    ],
    limits: {
      en: 'The count of 1 against 6 comes from a single clip, so it does not measure overall accuracy. I have no saved accuracy figure for the brand classifier. The numbers come from the team’s slides, and there is no public repository.',
      th: 'ผล 1 เทียบ 6 คันมาจากคลิปเดียว จึงใช้บอกความแม่นยำโดยรวมไม่ได้ ผมไม่มีค่า accuracy ของโมเดลแยกยี่ห้อเก็บไว้ ตัวเลขทั้งหมดมาจากสไลด์ของทีม และยังไม่มี repository สาธารณะ',
    },
    tools: ['YOLO', 'PyTorch', 'MobileNet', 'TensorRT', 'NVIDIA Jetson Nano'],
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
