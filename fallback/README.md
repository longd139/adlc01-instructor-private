# Fallback khi chưa đủ quota/mạng/quyền
## Có thể dùng ngay không cần AI
Wheel reference V1/V2 và fixture A là mã do trợ lý/GV biên soạn. A/B ở đây là **scripted fixture**, không phải experiment AI đã ghi lại. Cùng input/state/reset, chạy tests/wheel.test.ts bằng `npm run fallback:evidence`; JSON output là kết quả máy thật của checks, không là transcript model.
GV demo ?v1, ?variant=A và V2 trên bản riêng. SV dự đoán/kiểm 5 ca, đọc diff, ghi mode `scripted` và giới hạn; không chấm như lần gọi AI live.
## Bổ sung recorded AI thật trước lớp nếu có account
Điền CAPTURE.md, lưu prompt/model/account/quota đã che riêng tư, baseline/result SHA, timestamps, transcript/patch và checks thật. Không dùng nội dung chat mẫu như log chạy thực tế.
## Plugin/MCP
`npm run test:mcp` trong public kit gọi MCP thật qua stdio, có thể chạy không AI. Tool list/input/output không thay bằng chứng host Antigravity đã tích hợp. Dùng docs/tool-inventory với pending live nếu host chặn.
## GitHub/hosting
Git local và snapshot/zip đúng SHA thay tải online. Nếu host chưa sẵn, dùng LAN đã pilot và ghi phạm vi. Không giả GitHub CI/public deployment.
