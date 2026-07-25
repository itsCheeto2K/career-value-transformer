export interface SurveyQuestion {
  id: number;
  question: string;
  type: 'single' | 'multiple' | 'scale' | 'text';
  options?: string[];
  summaryResult: string;
}

export interface RespondentData {
  id: number;
  name: string;
  school: string;
  major: string;
  year: string;
  q1_cvConfidence: number; // 1-5 scale
  q2_hardestPart: string;
  q3_usedAI: string;
  q4_interviewFear: string;
}

export const surveyQuestionnaire: SurveyQuestion[] = [
  {
    id: 1,
    question: 'Bạn đánh giá mức độ tự tin vào khả năng tự viết CV chuẩn chuyên nghiệp của mình (Thang 1-5)?',
    type: 'scale',
    summaryResult: 'Trung bình 2.6 / 5. Có đến 78% sinh viên chọn từ 1 đến 3.',
  },
  {
    id: 2,
    question: 'Khó khăn lớn nhất của bạn khi làm CV là gì?',
    type: 'multiple',
    options: [
      'Không biết chuyển trải nghiệm học tập/làm thêm/CLB thành ngôn ngữ chuyên nghiệp (82%)',
      'Không biết nhà tuyển dụng/JD yêu cầu kỹ năng gì cụ thể (68%)',
      'Lo lắng không biết trả lời phỏng vấn ra sao khi nhà tuyển dụng hỏi sâu (74%)',
      'Trình bày bố cục & định dạng file CV (35%)',
    ],
    summaryResult: '82% sinh viên gặp khó khăn khi số liệu hóa & chuẩn hóa trải nghiệm ban đầu theo STAR.',
  },
  {
    id: 3,
    question: 'Bạn đã từng sử dụng các công cụ AI (ChatGPT, Claude...) để hỗ trợ viết CV chưa?',
    type: 'single',
    options: [
      'Đã dùng nhiều lần nhưng kết quả còn chung chung, hoa mỹ (64%)',
      'Có dùng 1-2 lần nhưng không biết prompt thế nào cho đúng (22%)',
      'Chưa từng sử dụng (14%)',
    ],
    summaryResult: '86% sinh viên đã tiếp cận AI nhưng AI phổ thông viết quá hoa mỹ, thiếu số liệu thực tế.',
  },
  {
    id: 4,
    question: 'Điều gì khiến bạn lo lắng nhất khi bước vào vòng phỏng vấn tuyển dụng?',
    type: 'text',
    summaryResult: 'Sợ bị xoáy sâu vào các chi tiết trong CV mà mình viết quá đà hoặc chưa ghi nhớ kỹ.',
  },
];

export const mockRespondentsList: RespondentData[] = [
  { id: 1, name: 'Trần Thanh N.', school: 'UEH', major: 'Marketing', year: 'Năm 4', q1_cvConfidence: 2, q2_hardestPart: 'Thiếu số liệu & không biết chuẩn hóa STAR', q3_usedAI: 'Đã dùng ChatGPT nhưng bị chung chung', q4_interviewFear: 'Ngợp khi nhà tuyển dụng hỏi xoáy vào chi tiết dự án' },
  { id: 2, name: 'Nguyễn Văn H.', school: 'UAH', major: 'Quản trị kinh doanh', year: 'Năm 4', q1_cvConfidence: 3, q2_hardestPart: 'Không đối chiếu được với JD thực tế', q3_usedAI: 'Có dùng nhưng chưa biết prompt', q4_interviewFear: 'Lo bị bắt lỗi vì CV viết quá bóng bẩy' },
  { id: 3, name: 'Lê Minh T.', school: 'BUH', major: 'Tài chính - Ngân hàng', year: 'Năm 4', q1_cvConfidence: 2, q2_hardestPart: 'Làm thêm làm thu ngân không biết đưa vào CV làm sao', q3_usedAI: 'Đã dùng ChatGPT', q4_interviewFear: 'Thiếu tự tin, trả lời ấp úng khi phỏng vấn' },
  { id: 4, name: 'Phạm Quỳnh A.', school: 'UEH', major: 'Kinh doanh quốc tế', year: 'Năm 3', q1_cvConfidence: 3, q2_hardestPart: 'Biết kỹ năng nhưng không biết chứng minh', q3_usedAI: 'Đã dùng ChatGPT nhiều lần', q4_interviewFear: 'Sợ câu hỏi tình huống thực tế' },
  { id: 5, name: 'Đặng Hoàng K.', school: 'HUB', major: 'Logistics', year: 'Năm 4', q1_cvConfidence: 2, q2_hardestPart: 'Không có kinh nghiệm chính thức, chỉ có bài tập nhóm', q3_usedAI: 'Chưa dùng AI', q4_interviewFear: 'Không biết cách kể câu chuyện STAR' },
  { id: 6, name: 'Vũ Ngọc M.', school: 'FTU2', major: 'Marketing', year: 'Năm 4', q1_cvConfidence: 3, q2_hardestPart: 'Số liệu hóa kết quả dự án', q3_usedAI: 'Đã dùng Claude', q4_interviewFear: 'Lo lắng tính trung thực của các con số' },
  { id: 7, name: 'Bùi Đức A.', school: 'UEH', major: 'Hệ thống thông tin', year: 'Năm 4', q1_cvConfidence: 2, q2_hardestPart: 'Không biết JD tuyển dụng cần thêm tool gì', q3_usedAI: 'Đã dùng ChatGPT', q4_interviewFear: 'Sợ hỏi bài tập phỏng vấn thử' },
  { id: 8, name: 'Hoàng Kim O.', school: 'UFM', major: 'Thương mại điện tử', year: 'Năm 4', q1_cvConfidence: 2, q2_hardestPart: 'Viết CV dài dòng, thiếu trọng tâm', q3_usedAI: 'Có dùng 1 lần', q4_interviewFear: 'Run và quên thông tin trong CV' },
];
