# คู่มือพัฒนา รัน และ deploy (สำหรับเจ้าของ repo)

เขียนให้ตัวเองอ่านย้อนหลัง อธิบายว่าแต่ละคำสั่งทำอะไร และวางแผน deploy กับ CI/CD ไว้ล่วงหน้า

## 1. localhost คืออะไร

`localhost` คือชื่อของ "เครื่องคุณเอง" (ที่อยู่ 127.0.0.1) เมื่อเปิด `http://localhost:3000` เบราว์เซอร์จะคุยกับโปรแกรมที่รันอยู่บนเครื่องนี้ ไม่ได้ออกอินเทอร์เน็ต คนอื่นเปิดลิงก์นี้ไม่ได้

ตัวเลขหลังโคลอน (`:3000`) คือ **พอร์ต** เหมือนเลขประตู เครื่องเดียวรันโปรแกรมได้หลายตัวถ้าใช้คนละพอร์ต ถ้าพอร์ตชน Next.js จะขยับไป 3001 ให้เอง

## 2. คำสั่ง npm ที่ใช้บ่อย

รันในโฟลเดอร์ `portfolio/` (ที่มีไฟล์ `package.json`) คำสั่งทั้งหมดนิยามไว้ใน `package.json` หมวด `scripts`

| คำสั่ง | ทำอะไร | ใช้เมื่อไร |
| --- | --- | --- |
| `npm ci` | ติดตั้งแพ็กเกจตาม `package-lock.json` เป๊ะ ๆ | ครั้งแรกหลัง clone หรือเมื่อ lockfile เปลี่ยน |
| `npm run dev` | เปิด dev server ที่ http://localhost:3000 | ตอนแก้โค้ด หน้าเว็บรีเฟรชเองทุกครั้งที่เซฟไฟล์ |
| `npm run verify` | ตรวจครบ: lint, type check, content guard, build | ก่อน commit ทุกครั้ง (CI รันคำสั่งเดียวกัน) |
| `npm run build` | สร้างเว็บจริงเป็นไฟล์ static ในโฟลเดอร์ `.next` | ปกติเรียกผ่าน `verify` |
| `npm run start` | เปิดเว็บที่ build แล้ว ที่ http://localhost:3000 | ดูหน้าตาแบบที่ผู้ใช้จริงเห็น (เร็วกว่า dev) |

### dev กับ start ต่างกันอย่างไร

- `npm run dev` ใช้ตอนเขียนโค้ด มี hot reload และข้อความ error ละเอียด แต่ช้ากว่าและไม่ตรงกับเว็บจริง 100%
- `npm run build` แล้ว `npm run start` คือเว็บที่ผู้ใช้จะเห็นจริง ใช้ตรวจ animation, ฟอนต์ และความเร็วก่อน deploy

### ขั้นตอนครั้งแรก

```bash
cd portfolio
npm ci            # ติดตั้งแพ็กเกจ (ใช้เวลาครู่เดียว)
npm run dev       # เปิดเว็บ แล้วเข้า http://localhost:3000
```

หยุด server ด้วย `Ctrl + C` ใน terminal เดิม

ถ้าเปิดแล้วหน้าเว็บขึ้น `/en` และ `/th` แสดงว่าถูกต้อง (`/` จะ redirect ไป `/en`)

## 3. โฟลว์ Git ที่ใช้จากนี้

บทเรียนจากรอบแรก: งานรอบใหญ่ค้างบนเครื่องนานโดยไม่ commit และไม่ push ถ้าเครื่องพังหรือแก้ผิดจะย้อนกลับไม่ได้ จากนี้ใช้ขั้นตอนนี้

1. สร้าง branch สำหรับงานหนึ่งเรื่อง: `git switch -c feat/ชื่องาน`
2. แก้ แล้ว `npm run verify` ให้ผ่าน
3. `git add -A` และ `git commit -m "feat: ..."` ทุกครั้งที่งานย่อยเสร็จ อย่ารอให้งานใหญ่เสร็จ
4. `git push -u origin feat/ชื่องาน` ทุกครั้งหลัง commit
5. เปิด Pull Request บน GitHub CI จะรันเอง ผ่านแล้วค่อย merge (แนะนำ Squash and merge)
6. `git switch main && git pull` เพื่อดึงผลที่ merge กลับมา

ตรวจว่ามีงานค้างไม่ได้ push ไหม:

```bash
git status -sb
```

ถ้าบรรทัดแรกขึ้น `ahead 2` แปลว่ามี 2 commit ที่ยังไม่ขึ้น GitHub ถ้ามีไฟล์ขึ้นรายการข้างล่างแปลว่ายังไม่ได้ commit

รูปแบบข้อความ commit: `feat:` ฟีเจอร์ใหม่, `fix:` แก้บั๊ก, `docs:` เอกสาร, `refactor:` จัดโค้ด, `chore:` งานจุกจิก

## 4. CI คืออะไร และตอนนี้ทำอะไรอยู่

CI (Continuous Integration) คือหุ่นยนต์บน GitHub ที่รัน `npm run verify` ให้ทุกครั้งที่มี push ไป `main` หรือมี Pull Request ตั้งค่าไว้ที่ `.github/workflows/ci.yml`

ถ้า CI แดง แปลว่ามีอะไรพังที่ควรแก้ก่อนปล่อยงาน ดูผลที่แท็บ Actions ของ repo หรือสั่ง `gh run list`

## 5. CD / Deploy: แผน

CD (Continuous Delivery) คือการเอาเว็บที่ผ่าน CI ขึ้นอินเทอร์เน็ตอัตโนมัติ

**ตัวเลือกที่แนะนำ: Vercel** (ผู้สร้าง Next.js, ฟรีสำหรับ portfolio ส่วนตัว)

| เหตุการณ์ | ผลที่ได้ |
| --- | --- |
| push ไป `main` | deploy เป็นเว็บจริง (production) |
| เปิด Pull Request | ได้ลิงก์ preview ของ branch นั้น ส่งให้คนอื่นดูก่อน merge |
| deploy พัง | เว็บเดิมยังอยู่ และกดย้อนกลับ (rollback) เป็นเวอร์ชันก่อนหน้าได้ในคลิกเดียว |

ขั้นตอนตอนจะ deploy (ทำเมื่อพร้อมเท่านั้น ยังไม่ได้ทำ):

1. สมัคร/ล็อกอิน Vercel ด้วยบัญชี GitHub
2. Import repo `Up2mEz/portfolio` (Framework: Next.js ตรวจเจออัตโนมัติ, ไม่ต้องตั้ง environment variable)
3. กด Deploy จะได้โดเมน `*.vercel.app`
4. ถ้าต้องการโดเมนเอง ซื้อแล้วผูกที่ Settings > Domains

ทางเลือกอื่น: Cloudflare Pages (ฟรีเช่นกัน) ขั้นตอนใกล้เคียงกัน

### สิ่งที่ควรตั้งบน GitHub ก่อน deploy (เปิดแล้วทั้งสองอย่าง)

- Branch protection บน `main` (เปิดแล้ว 2026-12-22): ต้องผ่าน CI และต้องผ่าน Pull Request ก่อน merge กันไม่ให้พังเว็บจริงโดยไม่ตั้งใจ
- เปิด Dependabot (ไฟล์ตั้งค่าอยู่แล้วที่ `.github/dependabot.yml`) ให้เสนอ PR อัปเดตแพ็กเกจรายสัปดาห์

## 6. เช็กลิสต์ก่อนปล่อยงานทุกครั้ง

- [ ] `npm run verify` ผ่าน
- [ ] เปิด `npm run start` ดูที่ 375px และ 1280px ทั้ง `/en` และ `/th`
- [ ] ไม่มีเบอร์โทร GPA token หรือลิงก์ repo private ในโค้ดและรูป
- [ ] ทุกตัวเลขผลงานตรงกับหลักฐานใน `profile/EXPERIENCE_BANK.md`
- [ ] push แล้ว CI เขียว

## 7. เมื่อมีปัญหา

| อาการ | วิธีแก้ |
| --- | --- |
| `npm run dev` ขึ้น "port in use" | ปิด terminal เก่าที่ยังรันอยู่ หรือใช้พอร์ตใหม่ `npm run dev -- -p 3100` |
| แก้โค้ดแล้วหน้าเว็บไม่เปลี่ยนตอน `start` | `start` ไม่ hot reload ต้อง `npm run build` ใหม่ |
| `verify` แดงที่ `check:content` | มีขีดยาว เบอร์โทร คำว่า GPA หรือคำต้องห้ามใน `src/` อ่านข้อความ error แล้วแก้ตามบรรทัดที่ระบุ |
| CI แดงแต่เครื่องผ่าน | ดู log ที่แท็บ Actions มักเป็นเรื่อง Node เวอร์ชัน หรือไฟล์ที่ลืม commit |

## 8. เวอร์ชันของดีไซน์ และวิธีย้อนกลับ

| Tag | คืออะไร |
| --- | --- |
| `v1-classic` | การ์ดขาวทึบ ปุ่มมุม 12px |
| `v2-mirror-glass` | ปุ่ม navbar และการ์ดแบบแก้ว |

Tag คือป้ายชื่อที่ติดไว้กับ commit หนึ่งอัน ไม่ขยับตามงานใหม่

**ดูเวอร์ชันเก่าในเครื่อง** (เว็บจริงไม่เปลี่ยน): `git switch --detach v1-classic` แล้ว `npm ci` และ `npm run dev` ดูเสร็จกลับด้วย `git switch main`

**ย้อนเว็บจริงแบบถาวร:** v2 ทั้งหมดอยู่ใน commit เดียว จึงยกเลิกได้ด้วยคำสั่งเดียว งานอื่นที่ทำหลังจากนั้นไม่หาย

```bash
git switch main && git pull
git switch -c revert/mirror-glass
git revert v2-mirror-glass
git push -u origin revert/mirror-glass   # แล้วเปิด PR และ merge ตามปกติ
```

**ย้อนเว็บจริงทันทีแบบชั่วคราว:** Vercel > Deployments > เลือกอันเก่า > Instant Rollback หลังทำแล้ว push ใหม่จะยังไม่ขึ้นเว็บจนกว่าจะกดยกเลิก rollback

## 9. เทสอัตโนมัติ (end-to-end)

โฟลเดอร์ `e2e/` มีสคริปต์ที่เปิดเว็บจริงในเบราว์เซอร์ คลิก เลื่อน แล้วตรวจผลให้ รันบน Chrome แบบคอม และ WebKit ขนาด iPhone (engine เดียวกับ Safari)

```bash
npx playwright install chromium webkit   # ครั้งแรกครั้งเดียว
npm run build
npm run test:e2e
```

เวลาเจอบัค ให้เขียนเทสที่แดงเพราะบัคนั้นก่อน แล้วค่อยแก้จนเขียว บัคเดิมจะกลับมาเงียบ ๆ ไม่ได้อีก เพราะ CI รันเทสชุดนี้ทุก PR

### วงจรทำงานหนึ่งรอบ (SDLC แบบย่อ)

| ขั้น | ทำอะไร | ในโปรเจกต์นี้ |
| --- | --- | --- |
| Requirement | ตกลงว่าต้องการอะไร | ข้อความที่สั่งงาน |
| Design | เลือกวิธีทำ | `DESIGN.md` |
| Implement | เขียนโค้ดใน branch แยก | `git switch -c fix/...` |
| Test | ตรวจว่าใช้ได้และของเดิมไม่พัง | `npm run verify`, `npm run test:e2e` |
| Review | ดูความต่างก่อนรวม | Pull Request, CI, ลิงก์ preview |
| Deploy | เอาขึ้นเว็บจริง | merge เข้า `main` แล้ว Vercel ทำต่อ |
| Maintain | ใช้จริง เจอบัค วนกลับไปข้อแรก | Tag, rollback |
