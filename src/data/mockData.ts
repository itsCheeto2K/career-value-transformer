import { 
  UserProfile, 
  TransformedExperience, 
  SkillItem, 
  SkillRoadmapWeek, 
  JournalEntry,
  MockQuestion
} from '../types';

export const initialUserProfile: UserProfile = {
  name: 'Nguyễn Minh Thư',
  major: 'Marketing',
  targetRole: 'Marketing Executive',
  confidenceScore: 4.4,
  initialScore: 2.6,
  isOnboarded: true,
};

export const initialExperiences: TransformedExperience[] = [
  {
    id: 'exp-1',
    title: 'Dự án Marketing',
    category: 'Dự án học tập',
    rawDescription: 'Tham gia dự án nhóm môn Marketing',
    star: {
      situation: 'Dự án bài tập môn Marketing căn bản tại đại học.',
      task: 'Xây dựng kế hoạch ra mắt sản phẩm nước giải khát mới cho sinh viên.',
      action: 'Dẫn dắt nhóm 5 người, phân công nhiệm vụ nghiên cứu thị trường, lập bản đồ phân khúc và thiết kế thông điệp truyền thông.',
      result: 'Triển khai chiến dịch thử nghiệm trên campus, tiếp cận hơn 2.000 sinh viên và đạt điểm A+ bài tập nhóm.',
    },
    transformedText: 'Dẫn dắt nhóm 5 người triển khai chiến dịch, tiếp cận hơn 2.000 sinh viên',
    skillsExtracted: ['Lập kế hoạch chiến dịch', 'Dẫn dắt nhóm', 'Quản lý tiến độ'],
    createdAt: '2026-07-20',
  },
  {
    id: 'exp-2',
    title: 'Làm thêm Highlands',
    category: 'Làm thêm',
    rawDescription: 'Làm thu ngân và pha chế ở cửa hàng Highlands Coffee',
    star: {
      situation: 'Cửa hàng Highlands Coffee khu vực trung tâm đông khách giờ cao điểm.',
      task: 'Đảm bảo phục vụ nhanh chóng, chính xác và giải quyết thắc mắc khách hàng.',
      action: 'Trực tiếp phục vụ và xử lý hơn 100+ đơn hàng mỗi ca, phối hợp nhịp nhàng với đội pha chế.',
      result: 'Giữ chỉ số hài lòng khách hàng trên 95% và đào tạo 2 nhân viên mới.',
    },
    transformedText: 'Phục vụ khách hàng, xử lý 100+ đơn/ca và đào tạo nhân sự mới',
    skillsExtracted: ['Quản lý thời gian', 'Xử lý tình huống', 'Làm việc nhóm'],
    createdAt: '2026-07-21',
  },
  {
    id: 'exp-3',
    title: 'CLB Tình nguyện',
    category: 'CLB / Ngoại khóa',
    rawDescription: 'Thành viên ban truyền thông CLB Tình nguyện',
    star: {
      situation: 'Chiến dịch Mùa hè xanh quy mô toàn trường.',
      task: 'Truyền thông thu hút 200 tình nguyện viên tham gia.',
      action: 'Sản xuất 15 bài viết fanpage và thiết kế poster sự kiện.',
      result: 'Tổ chức sự kiện CLB tình nguyện thành công cho hơn 200 người tham dự.',
    },
    transformedText: 'Tổ chức sự kiện CLB tình nguyện cho hơn 200 người tham dự',
    skillsExtracted: ['Viết nội dung', 'Tổ chức sự kiện', 'Sản xuất hình ảnh'],
    createdAt: '2026-07-22',
  },
];

export const initialSkills: SkillItem[] = [
  {
    id: 'skill-1',
    name: 'Viết nội dung',
    status: 'Đã có',
    jdMatchPercentage: 95,
    description: 'Năng lực sáng tạo thông điệp truyền thông và bài viết đa kênh.',
  },
  {
    id: 'skill-2',
    name: 'Làm việc nhóm',
    status: 'Đã có',
    jdMatchPercentage: 90,
    description: 'Phối hợp hiệu quả, giao tiếp rõ ràng và hỗ trợ đồng đội.',
  },
  {
    id: 'skill-3',
    name: 'Quản lý dự án cơ bản',
    status: 'Đã có',
    jdMatchPercentage: 85,
    description: 'Theo dõi tiến độ, phân công công việc và đảm bảo deadline.',
  },
  {
    id: 'skill-4',
    name: 'Google Analytics',
    status: 'Còn thiếu',
    jdMatchPercentage: 90,
    description: '90% JD Marketing yêu cầu kỹ năng đọc số liệu cơ bản',
    freeCourse: {
      title: 'Khóa học miễn phí: Google Analytics for Beginners (2h)',
      duration: '2 giờ',
    },
    practiceTask: 'Bài thực hành: Đọc báo cáo GA4 & phân tích lượng truy cập',
  },
  {
    id: 'skill-5',
    name: 'Meta Ads',
    status: 'Còn thiếu',
    jdMatchPercentage: 80,
    description: '80% JD yêu cầu thiết lập và tối ưu chiến dịch quảng cáo Facebook/Instagram',
    freeCourse: {
      title: 'Khóa học Meta Certified Digital Marketing Associate',
      duration: '3 giờ',
    },
    practiceTask: 'Bài thực hành: Tạo chiến dịch A/B testing ngân sách nhỏ',
  },
  {
    id: 'skill-6',
    name: 'Thiết kế Canva',
    status: 'Còn thiếu',
    jdMatchPercentage: 75,
    description: '75% JD yêu cầu chủ động thiết kế ấn phẩm truyền thông cơ bản',
    freeCourse: {
      title: 'Lớp học Canva Design Essentials cho Marketer',
      duration: '1.5 giờ',
    },
    practiceTask: 'Bài thực hành: Thiết kế bộ Banner Social 3 kích thước',
  },
];

export const initialRoadmap: SkillRoadmapWeek[] = [
  {
    weekNumber: 1,
    skillName: 'Google Analytics',
    status: 'Xong',
    progressPercentage: 100,
  },
  {
    weekNumber: 2,
    skillName: 'Meta Ads',
    status: '60%',
    progressPercentage: 60,
  },
  {
    weekNumber: 3,
    skillName: 'Canva',
    status: 'Chưa',
    progressPercentage: 0,
  },
];

export const initialJournalEntries: JournalEntry[] = [
  {
    id: 'j-1',
    date: 'Hôm nay',
    skillName: 'Google Analytics',
    notes: 'Xem xong video hướng dẫn đọc báo cáo GA4 & thực hành lọc User theo Channel.',
    category: 'Xem video',
  },
  {
    id: 'j-2',
    date: 'Hôm qua',
    skillName: 'Meta Ads',
    notes: 'Tìm hiểu về Custom Audience và Lookalike Audience trên Meta Business Manager.',
    category: 'Đọc tài liệu',
  },
];

export const defaultMockQuestions: MockQuestion[] = [
  {
    id: 'q-1',
    question: 'Bạn nói đã điều phối nhóm 5 người — cụ thể bạn phân công thế nào?',
    contextSkill: 'Điều phối nhóm & Dẫn dắt',
  },
  {
    id: 'q-2',
    question: 'Làm thế nào bạn đạt được con số 2.000 sinh viên trong chiến dịch dự án Marketing?',
    contextSkill: 'Đo lường kết quả & Số liệu',
  },
  {
    id: 'q-3',
    question: 'Khi làm việc tại Highlands, bạn đã xử lý tình huống khách hàng phàn nàn ra sao?',
    contextSkill: 'Xử lý tình huống',
  },
];

// Document content for Design Thinking Presentation Deck & Script
export const designThinkingPresentation = {
  groupName: 'NHÓM ĐỀ TÀI 2 · MÔN DESIGN THINKING',
  title: 'KỊCH BẢN THUYẾT TRÌNH HOÀN CHỈNH: Career Value Transformer',
  subtitle: 'Phiên bản sau phản biện của giảng viên — 10 phút thuyết trình + 10 phút hỏi đáp',
  sections: [
    {
      id: '0',
      title: '0. THAY ĐỔI SO VỚI BẢN ĐẦU',
      content: `Bài giữ nguyên toàn bộ phần nghiên cứu gốc (Empathize, Define) vì insight cốt lõi vẫn đúng — sinh viên không thiếu kinh nghiệm mà thiếu công cụ chuyển hóa.
Phần Solution được mở rộng từ 1 tính năng viết CV thành 1 hành trình 3 bước, để trả lời trực tiếp 2 phản biện của giảng viên:
(1) AI phổ thông đã viết câu tốt rồi, khác biệt của app là gì?
(2) Làm sao đảm bảo sinh viên không chỉ 'viết hay' mà còn trung thực và trả lời được khi phỏng vấn thật.`
    },
    {
      id: '1',
      title: '1. TUYÊN BỐ VẤN ĐỀ (PROBLEM STATEMENT) — BẢN CUỐI',
      content: `Sinh viên năm cuối khối ngành Kinh tế cần một cách để nhận diện và chứng minh giá trị nghề nghiệp thực sự của mình, vì họ không thực sự thiếu kinh nghiệm hay khả năng diễn đạt — công nghệ AI hiện tại đã hỗ trợ tốt phần viết — mà thiếu một quy trình giúp họ tự nhận ra mình có gì, còn thiếu gì so với yêu cầu thực tế của doanh nghiệp, và cách chứng minh điều đó một cách trung thực khi bị hỏi sâu trong phỏng vấn.

📊 Số liệu cốt lõi:
• 82% sinh viên không biết chuyển hóa hoạt động học thuật, ngoại khóa thành kinh nghiệm chuyên nghiệp.
• 78% lo lắng về CV thường xuyên.
• Mức tự tin tự viết CV chỉ đạt 2.6/5.`
    },
    {
      id: '2',
      title: '2. TUYÊN BỐ GIẢI PHÁP (SOLUTION STATEMENT) — BẢN CUỐI',
      content: `Career Value Transformer là một hành trình đồng hành 3 bước giúp sinh viên năm cuối khối ngành Kinh tế:
(1) Chuyển hóa trải nghiệm sẵn có thành nội dung CV theo cấu trúc STAR,
(2) Đối chiếu năng lực hiện tại với yêu cầu thực tế của doanh nghiệp để nhận diện khoảng trống kỹ năng,
(3) Rèn luyện kỹ năng còn thiếu qua nhật ký theo thời gian, đồng thời tự kiểm chứng độ vững vàng và trung thực của câu chuyện mình kể qua một phiên phỏng vấn thử với AI — trước khi bước vào phỏng vấn thật.

Ba bước được hợp nhất trong một app duy nhất, có trang chủ (Home Dashboard) và thanh điều hướng dưới xuyên suốt.`
    },
    {
      id: '3',
      title: '3. KIẾN TRÚC TỔNG THỂ CỦA APP',
      content: `App có 1 trang chủ trung tâm (Home Dashboard) hiển thị đồng hồ tự tin và 3 thẻ tóm tắt tiến độ, cùng thanh điều hướng dưới với 4 tab: Trang chủ, Hồ sơ CV, Kỹ năng, Nhật ký. Mọi luồng đều xuất phát và quay về trang chủ này, thay vì nối tiếp tuyến tính như bản demo đầu tiên.`
    },
    {
      id: '4',
      title: '4. BỘ CÂU HỎI & TRẢ LỜI VẤN ĐÁP (Q&A PHẢN BIỆN)',
      qaList: [
        {
          q: 'Hiện tại có AI viết CV được rồi, còn cần app làm gì?',
          a: 'AI viết tốt khi mình biết cách hỏi. Nhưng 82% sinh viên chưa nhận ra trải nghiệm của mình có gì đáng để đưa vào CV. Career Value Transformer là bước hướng dẫn theo STAR đứng trước bước viết, giúp sinh viên tự khai thác đúng thông tin trước.'
        },
        {
          q: 'AI chỉ cần chắt lọc thực tế là đủ, còn phỏng vấn thì nhà tuyển dụng tự kiểm tra thực tế mà?',
          a: 'Đúng, nhưng nếu sinh viên không tự hiểu rõ câu chuyện theo cấu trúc STAR, sẽ trả lời ấp úng khi phỏng vấn hỏi sâu. App giúp sinh viên tự làm chủ câu chuyện của mình để trả lời nhất quán khi phỏng vấn thật.'
        },
        {
          q: 'App có thay AI viết văn bản không?',
          a: 'Không. App lấp khoảng trống ở giữa: giúp sinh viên hiểu rõ giá trị bản thân trước khi diễn đạt ra bất kỳ hình thức nào.'
        }
      ]
    }
  ]
};
