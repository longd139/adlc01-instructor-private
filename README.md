# Kit riêng GV/TA — không push cùng repo SV
Repo GV/TA: https://github.com/longd139/adlc01-instructor-private (tạm public theo quyết định người phụ trách; tên repo không phản ánh quyền hiện tại). Clone hai repo vào cùng thư mục cha:
```text
git clone https://github.com/longd139/adlc01-classroom.git
git clone https://github.com/longd139/adlc01-instructor-private.git
```
Thư mục sibling `adlc01-classroom` phải giữ nguyên tên/vị trí. Cài `npm ci` ở cả 2 thư mục. `npm test`, `npm run build`, `npx playwright install chromium`, `npm run test:e2e`.
`npm run dev:wheel` → 5183: V2 đầy đủ, `?v1` demo V1, `?variant=A` fixture lỗi do GV viết.
`npm run dev:roombook` → 5184 (API3100): solution inject vào nền tảng public. Dữ liệu riêng `data/`, không dùng DB starter.
Reference không phải đáp án duy nhất; không phát solution hoặc Git history private cho SV trước nộp V1.
`release-demo/` là bản RoomBook hoàn chỉnh riêng để thử build/start/deploy; đã thay cả API test và UI journey, không phải starter SV. Tạo lại bằng `node tools/prepare-demo-release.mjs` chỉ khi thư mục đích chưa tồn tại; không tự ghi đè bản GV đã sửa.
Fallback không AI: `node --import tsx tools/replay-wheel.ts` tạo 5 kết quả A/B scripted thật ở fallback/evidence/ab.actual.json. Đây là fixture sư phạm, không phải transcript Antigravity.
## Trước dạy
Đọc docs/demo-guide.md, docs/readiness.md và fallback/README.md. Chạy test lại trên OS/Node của lớp.
MCP protocol pilot có test tự động; Antigravity skill/plugin loading, tài khoản/quota, hosting và remote GitHub phải kiểm trực tiếp, không tự ghi live đạt.
## Chuyển lời giải sang bài riêng để minh họa
Tạo clone làm việc riêng của repo SV, không sửa baseline. GV có thể đối chiếu service reference với booking-service TODO; duyệt mỗi phần reveal. Không copy cả kit vào public.
