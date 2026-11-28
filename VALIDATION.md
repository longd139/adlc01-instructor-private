# Kết quả kiểm chứng source — 29/11/2026

## Đã chạy thật trên máy này
| Bản | Kiểm tra | Kết quả |
|---|---|---|
|Classroom|TypeScript + 8 platform/API/MCP tests + build|Đạt trên Node 26.13.1 và 24.22.3|
|Classroom|3 Chromium E2E|Đạt: counter, wheel starter 375px, RoomBook auth/rooms/TODO|
|GV/TA|13 reference tests|Đạt trên Node 26.13.1 và 24.22.3|
|GV/TA|2 Chromium E2E|Đạt: wheel quay/history/reload/reset; RoomBook login/filter/create/reload/cancel/375px|
|GV/TA|Build wheel + RoomBook UI|Đạt|
|RoomBook full release-demo|TypeScript +12 tests +build +3 Chromium E2E|Đạt, standalone bản GV|
|MCP protocol|Client/stdio handshake + tool list + read + input rejection|Đạt, không dùng tài khoản AI|
|Race pilot|Hai HTTP process/connection độc lập, cùng SQLite file|5 cặp đồng thời đều 201+409; đúng 5 row sau 5 cặp|
|Fallback scripted|5 ca A/B fixtures|B đạt cả 5; A bộc lộ 3 lỗi có chủ ý. fallback/evidence/ab.actual.json|
|Dependencies|npm audit --omit=dev|Registry báo 0 vulnerability ở lần kiểm; chưa thay security review tổng thể|

## Phạm vi của race pilot
Hai process được fork thật bằng Node, mỗi process có DB connection/server riêng. Từ parent gửi đồng thời 2 request cùng room/time, kiểm HTTP và số row DB. Có timeout/cleanup. Không dựa vào Promise.all của hai thao tác SQLite sync trong cùng event loop rồi tự gọi là race test.

## Chưa xác minh do cần tài nguyên/môi trường khác
- GitHub remote/CI run: chưa có remote và chưa push.
- Antigravity account/OS/surface, quota A/B+nâng cấp, plugin validate/load và Skill được host gọi: chưa chạy trên tài khoản lớp. `agy` chưa có trong PATH của phiên kiểm.
- Docker Engine chưa chạy nên chưa build/run image; Dockerfile và hướng dẫn deploy là cấu hình chờ pilot.
- Hosting/HTTPS/storage/rollback từ thiết bị khác: chưa có môi trường cấp cho lớp.
- Không có transcript AI recorded thật; fallback hiện là scripted replay ghi nhãn rõ.

## Dùng và tái kiểm
Public: npm ci; npm run check; npx playwright install chromium; npm run test:e2e.
Private: npm ci; npm test; npm run build; npm run test:e2e.
Node 24: có thể dùng Node đã cài tương ứng; lần này còn kiểm bằng npm exec package node@24 (24.22.3).
Ảnh UI đã xem ở evidence/previews/wheel.png và roombook.png. Data preview/E2E ở data/, bị loại khỏi Git.
Giữ repo classroom và private là hai thư mục sibling; private imports nền tảng public để tránh hai implementation nền tảng khác nhau.
