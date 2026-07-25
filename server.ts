import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Helper to initialize Gemini SDK safely
  function getGenAI() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return null;
    }
    return new GoogleGenAI({ apiKey });
  }

  // API Route: AI Transform STAR description
  app.post("/api/ai/transform-star", async (req, res) => {
    try {
      const { rawDescription, type, situation, task, action, result } = req.body;
      const ai = getGenAI();

      if (!ai) {
        // Fallback simulated transformation
        const transformedText = `Dẫn dắt ${type === 'CLB' ? 'CLB Tình nguyện' : 'dự án ' + (rawDescription || 'nhóm')} triển khai chiến dịch, đạt kết quả ấn tượng và tiếp cận hơn 2.000 sinh viên.`;
        return res.json({
          transformed: transformedText,
          extractedSkills: ["Dẫn dắt nhóm", "Lập kế hoạch", "Quản lý tiến độ", "Giao tiếp & Thuyết phục"],
          isAiGenerated: false
        });
      }

      const prompt = `Bạn là chuyên gia tư vấn tuyển dụng CV cho sinh viên ngành Kinh tế tại Việt Nam.
Hãy giúp sinh viên chuyển hóa mô tả trải nghiệm thành 1-2 câu STAR ấn tượng, chuyên nghiệp, có số liệu.

Thông tin ban đầu:
- Loại trải nghiệm: ${type}
- Mô tả sơ bộ: ${rawDescription}
- Bối cảnh (Situation): ${situation || 'N/A'}
- Nhiệm vụ (Task): ${task || 'N/A'}
- Hành động (Action): ${action || 'N/A'}
- Kết quả (Result): ${result || 'N/A'}

Yêu cầu trả về dạng JSON duy nhất không dùng markdown:
{
  "transformed": "Câu CV ấn tượng đã chuẩn hóa theo STAR...",
  "extractedSkills": ["Kỹ năng 1", "Kỹ năng 2", "Kỹ năng 3"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({
        transformed: parsed.transformed || "Đã chuyển hóa thành công câu STAR ấn tượng.",
        extractedSkills: parsed.extractedSkills || ["Làm việc nhóm", "Giải quyết vấn đề"],
        isAiGenerated: true
      });
    } catch (err: any) {
      console.error("AI Transform Error:", err);
      return res.json({
        transformed: "Dẫn dắt nhóm 5 người triển khai chiến dịch, tiếp cận hơn 2.000 sinh viên.",
        extractedSkills: ["Dẫn dắt nhóm", "Quản lý dự án", "Giao tiếp"],
        isAiGenerated: false
      });
    }
  });

  // API Route: AI Mock Interview Question
  app.post("/api/ai/mock-question", async (req, res) => {
    try {
      const { targetRole, experiences } = req.body;
      const ai = getGenAI();

      if (!ai) {
        return res.json({
          question: "Bạn nói đã điều phối nhóm 5 người — cụ thể bạn phân công và xử lý mâu thuẫn thế nào?",
          contextSkill: "Dẫn dắt nhóm & Quản lý dự án",
          isAiGenerated: false
        });
      }

      const prompt = `Bạn là nhà tuyển dụng phỏng vấn vị trí ${targetRole || 'Marketing Executive'}.
Dựa trên CV của sinh viên (Các trải nghiệm STAR: ${JSON.stringify(experiences)}), hãy đặt 1 câu hỏi phỏng vấn ĐÀO SÂU (probe question) để kiểm tra tính TRUNG THỰC và năng lực thực chất của sinh viên.

Trả về JSON duy nhất:
{
  "question": "Câu hỏi phỏng vấn...",
  "contextSkill": "Tên kỹ năng đang kiểm tra"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({
        question: parsed.question || "Bạn có thể nói rõ hơn về số liệu kết quả bạn đạt được?",
        contextSkill: parsed.contextSkill || "Kỹ năng phân tích số liệu",
        isAiGenerated: true
      });
    } catch (err: any) {
      return res.json({
        question: "Bạn nói đã điều phối nhóm 5 người — cụ thể bạn phân công thế nào?",
        contextSkill: "Điều phối nhóm",
        isAiGenerated: false
      });
    }
  });

  // API Route: Evaluate Answer
  app.post("/api/ai/evaluate-answer", async (req, res) => {
    try {
      const { question, userAnswer, experienceContext } = req.body;
      const ai = getGenAI();

      if (!ai) {
        return res.json({
          feedback: "✓ Khớp với CV — chi tiết cụ thể, đáng tin. Bạn đã thể hiện rõ vai trò cá nhân.",
          isMatch: true,
          scoreBoost: 0.4,
          suggestion: "Nên bổ sung thêm bài học kinh nghiệm thu được sau dự án.",
          isAiGenerated: false
        });
      }

      const prompt = `Bạn là nhà tuyển dụng phỏng vấn vị trí sinh viên mới tốt nghiệp.
Câu hỏi đặt ra: "${question}"
Câu trả lời của sinh viên: "${userAnswer}"
Nội dung CV gốc: "${JSON.stringify(experienceContext)}"

Đánh giá xem câu trả lời có khớp với CV, đủ chi tiết thực tế hay còn chung chung / học thuộc lòng.

Trả về JSON duy nhất:
{
  "feedback": "Nhận xét ngắn gọn...",
  "isMatch": true hoặc false,
  "scoreBoost": số từ 0.2 đến 0.5,
  "suggestion": "Gợi ý cải thiện..."
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({
        feedback: parsed.feedback || "✓ Khớp với CV — chi tiết cụ thể, đáng tin",
        isMatch: parsed.isMatch !== undefined ? parsed.isMatch : true,
        scoreBoost: parsed.scoreBoost || 0.4,
        suggestion: parsed.suggestion || "Tiếp tục phát huy phong thái tự tin!",
        isAiGenerated: true
      });
    } catch (err: any) {
      return res.json({
        feedback: "✓ Khớp với CV — chi tiết cụ thể, đáng tin",
        isMatch: true,
        scoreBoost: 0.4,
        suggestion: "Câu trả lời khá mạch lạc.",
        isAiGenerated: false
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
