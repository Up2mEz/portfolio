# DESIGN.md
Portfolio ของ Thanakrit Samoenar. เอกสารนี้เป็นแหล่งหลักของทิศทางดีไซน์และ stack ส่วนเนื้อหาอยู่ที่ `src/content/`

## 1. Design read
portfolio ส่วนตัวสำหรับ recruiter และ hiring manager สาย AI engineering, data science และ business analysis ที่อ่านแบบกวาดตา ภาษาดีไซน์แบบ evidence-first เหมือนเอกสารเทคนิคที่จัดวางดี

สิ่งที่ผู้ชมต้องได้ใน 10 วินาทีแรก: เป็นใครและทำสายไหน, ผลงานที่ตรวจสอบได้พร้อมตัวเลขจริง, ติดต่อได้ทางไหน

ข้อกำหนดจากเจ้าของ: ไม่เอาธีมมืดหรือดู dev เกินไป, ไม่เอา AI slop, อังกฤษเป็นหลักและสลับไทยได้, deploy บน Vercel หรือ Cloudflare Pages

## 2. Stack
| ส่วน | เลือก | เหตุผล |
|---|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript strict | static generation, routing แยกภาษา, deploy บน Vercel ได้ตรง ๆ |
| Styling | Tailwind CSS v4 (tokens ใน `@theme`) | โทเคนสีและรูปทรงอยู่ที่เดียว ไม่มี config แยก |
| Components | shadcn/ui pattern (Radix + cva) เฉพาะที่ใช้จริง: `Button`, `Sheet` (เมนูมือถือ) | เป็นโค้ดของเราเองและปรับตามโทเคนได้ ไม่ติดตั้งทั้งชุด |
| Icons | Phosphor (`@phosphor-icons/react`) | ใช้เฉพาะลูกศรและเมนู |
| Fonts | `next/font`: IBM Plex Sans, IBM Plex Sans Thai, IBM Plex Mono | ตระกูลเดียวครอบคลุมละติน/ไทย/ตัวเลข self-host |
| i18n | route `/en` และ `/th` ด้วย `[locale]` ไม่มีไลบรารีเพิ่ม | เนื้อหาเก็บเป็น `{ en, th }` ใน TypeScript ตรวจชนิดได้ |
| Chart | inline SVG/CSS จากตัวเลขจริง | ไม่ต้องใช้ chart library สำหรับกราฟ 3 แท่ง |
| Quality | ESLint, `tsc`, `scripts/check-content.mjs`, GitHub Actions | `npm run verify` ต้องผ่านก่อน merge |

ไม่ใช้: animation library (ไม่มี scroll animation), UI kit ทั้งชุด, CMS, ฐานข้อมูล

## 3. Dials
| Dial | ค่า | เหตุผล |
|---|---|---|
| DESIGN_VARIANCE | 6 | จัดวางไม่สมมาตรพอให้จำได้ แต่เนื้อหาเป็นตัวหลัก |
| MOTION_INTENSITY | 3 | เนื้อหาต้องไม่ถูกซ่อนรอ animation มีแค่ hover, focus, active |
| VISUAL_DENSITY | 4 | อ่าน case study ได้สบาย ไม่โล่งจนต้อง scroll หาเนื้อหา |

## 4. ระบบดีไซน์
ธีมสว่างล็อกทั้งหน้า (เจ้าของระบุว่าไม่ชอบธีมมืด จึงไม่ทำ dark mode โดยจงใจ)

### สี (ชุดเดียว ห้ามเพิ่ม)
| Token | ค่า | ใช้กับ | Contrast |
|---|---|---|---|
| `paper` | `#F4F5F7` | พื้นหน้า (เทาเย็น) | |
| `surface` | `#FFFFFF` | แถบ recognition | |
| `ink` | `#15171C` | ข้อความหลัก, ปุ่มหลัก | 16.4:1 |
| `muted` | `#4F5561` | ข้อความรอง | 6.9:1 |
| `accent` | `#B63A0A` | ลิงก์, ตัวเลขผลลัพธ์, focus ring | 5.4:1 บน paper |
| `rule` | `#C9CDD5` | เส้นแบ่ง (ไม่สื่อข้อมูล) | |

ไม่มี gradient, glow หรือเงา

### ตัวอักษรและรูปทรง
- IBM Plex Sans 400/500/600, Plex Sans Thai ตระกูลเดียวกันเพื่อน้ำหนักสายตาเท่ากัน, Plex Mono สำหรับตัวเลขผลลัพธ์
- ห้าม serif และห้าม Inter
- radius เดียวทั้งหน้า: 4px (`rounded-ui`) ไม่มี pill ไม่มีการ์ดมน
- ความกว้างบรรทัด 65ch, container 1120px, spacing ฐาน 8px

## 5. โครงหน้า
| ส่วน | Layout |
|---|---|
| Nav | แถวเดียวสูง 64px, เมนูมือถือเป็น Sheet |
| Hero | split 7/5 ชิดซ้าย รูปขวา, H1 + ข้อความ ≤ 20 คำ + ปุ่ม Email กับ GitHub, ไม่มี eyebrow |
| Recognition | แถบ 3 รางวัลแบบข้อความ |
| Work | ดัชนีเป็นแถว ชื่อ + บทบาท 1 บรรทัด + ตัวเลขเด่น ลิงก์ไป case study |
| About | คอลัมน์เดียว 65ch |
| Skills | รายการจัดกลุ่ม ทักษะที่มี case study ลิงก์ไปโปรเจกต์ ส่วนที่ไม่มีแยกไว้ชัดเจน |
| Contact | อีเมลตัวใหญ่ พื้นสว่าง |

หน้า case study (`/<locale>/work/<slug>`) ใช้โครงเดียวกันทุกโปรเจกต์: บริบท, **ส่วนที่ผมทำ / ส่วนที่ทีมทำ** สองคอลัมน์, การตัดสินใจหลัก, ผลลัพธ์พร้อมกราฟจากตัวเลขจริง (แกนเริ่มที่ 0), ข้อจำกัด, เครื่องมือและลิงก์หลักฐาน

## 6. กติกาข้อความ (บังคับด้วย `check:content`)
- ห้าม em dash และ en dash ทุกที่ที่ผู้ใช้เห็น ใช้ `-` หรือเขียนประโยคใหม่
- ห้ามคำฟุ่มเฟือย: elevate, seamless, passionate, leverage, cutting-edge ฯลฯ
- ห้ามเบอร์โทรและข้อมูลส่วนตัวเกินจำเป็น
- ไม่มี eyebrow, เลขหัวข้อ, จุดสีตกแต่ง, scroll cue, version footer
- ตัวเลขทุกตัวต้องมีที่มา ระบุว่าเป็นผลของทีมหรือของผม วัดบนอะไร และข้อจำกัด
- repo private ไม่ใส่ลิงก์ source
- ไทยเขียนเอง ไม่แปลตรงตัว

## 7. ภาพ
- รูปโปรไฟล์ `public/profile.jpg`
- ไม่ใช้ภาพสต็อก ภาพวาดมือ หรือหน้าจอปลอม
- ภาพของ case study ต้องเป็นของจริง (screenshot หรือแผนภาพจากเอกสารจริง) ยังไม่มีให้เว้นไว้

## 8. การเข้าถึง
- ปุ่มและลิงก์ใช้พื้นที่กด ≥ 44px, focus ring 3px สี accent, skip link, `lang` ถูกต้องต่อหน้า
- `prefers-reduced-motion` ปิด transition ทั้งหมด
- ทดสอบที่ 375, 768, 1024, 1440 ไม่มี horizontal overflow

## 9. เนื้อหาที่ยังต้องเติม
| เรื่อง | สถานะ |
|---|---|
| Forecasting / Linear Regression | รอ repo หรือ notebook |
| Computer Vision | มีเฉพาะข้อความใน resume ยังไม่มีบทบาทและผลวัดที่ยืนยัน |
| Business Analysis | ต้องการหลักฐานเพิ่ม (business rule, process flow) ที่ตรงกับงานที่ทำจริง |
| ภาพของแต่ละโปรเจกต์ | รอ screenshot |
| Flood Readiness Copilot | มีแค่รางวัล ยังไม่มีรายละเอียดระบบ |
| การสะกดชื่อ | portfolio ใช้ "Samoenar" ต้องให้ตรงกับ resume |
