# Kịch bản demo và điều phối GV/TA
## Slot 1 — 30 phút sau 45 phút theory
10 phút counter: đọc README/package, plan thay đổi giới hạn counter [0,10]. 10 phút GV thực hiện, SV code-along; 10 phút test biên/reset, đọc diff và log. Counter gốc đã chạy, thay đổi giới hạn là nội dung demo, không lấy wheel solution làm demo ngay.
## Slot 2
20 phút đầu: showcase và quay chọn 2 nhóm, mỗi nhóm 5 phút+3 Q&A. Kiểm wheel winner/mũi tên trước dùng; nếu lỗi bốc thăm có công bố. Sau theory, demo A/B cùng baseline/prompt/5ca, context.md/AGENTS.md và phiên mới. Reference A ở ?variant=A là fixture sư phạm do GV viết, không dùng làm “AI A đã chạy”. Nếu cần A/B từ AI thật phải ghi model/quota/transcript thật.
## Slot 3
Demo dùng examples/booking-design. Sau đó lab RoomBook. Nút thắt: chỉ cùng start hay mọi overlap? Gợi ý 1: vẽ thời gian; 2: liền kề/khác phòng; 3: đối chiếu AC/contract. Giữ đáp án ngoài gói SV.
## Slot 4
Demo 10 phút một vertical slice trên clone riêng; 10 phút hoàn thiện verify-story mẫu rồi đổi diff; 10 phút dùng plugin evidence-check + MCP read_course_card với quyền read. Cấu hình/cài trước lớp, không mất cả demo để đăng nhập. SV tự điền khung, không tính copy mẫu là năng lực.
## Slot 5
Demo red→fix→green trên sandbox riêng: bỏ owner check hoặc sửa overlap < thành <=; giải thích mutation có chủ ý. Không đưa lỗi bảo mật vào server lớp đang chia sẻ. Chạy test xác định failure đúng lý do rồi khôi phục, human review trước AI.
## Buổi 6
Chọn host/volume đã được đơn vị cấp; APP_ORIGIN HTTPS, DB_PATH volume, secure cookie và trust proxy đúng. Health không đủ: thiết bị khác login/create/reload/cancel; restart vẫn dữ liệu. Incident chỉ staging, rollback artifact không đổi schema.
## Báo cáo và gợi ý
Lab1: 10 chuẩn bị +25 gallery +5 exit. Lab2:20 đầu+20 cuối. Lab3–5:10 chuẩn bị+25 trình bày+5 exit. Ghi V1 trước gợi ý; 3 cấp: câu hỏi→ví dụ đối chiếu→template/checkpoint; nhóm đúng làm stretch cùng LO, không bắt tạo lỗi.


## Bản điều phối sinh viên hiện hành
Áp dụng docs/student-ready-delivery.md: preflight trước lớp, Lab 4 chia 40/30/25/20; Lab 5 chia 45/30/20/20, một evidence index và hạn pending 07/12/2026 17:00. Giữ lịch 45 theory/30 demo/115 lab và rubric; repo reference tạm public theo người phụ trách.
