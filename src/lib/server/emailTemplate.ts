export const verificationEmailTemplate = (code: string) => `
<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <title>코인탐정 회원가입 인증 코드</title>
     <style>
      body {
        font-family: 'Segoe UI', 'Noto Sans KR', sans-serif;
        background-color: #f9fafb;
        padding: 0;
        margin: 0;
      }

      .container {
        max-width: 480px;
        margin: 40px auto;
        background-color: #ffffff;
        border-radius: 12px;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.06);
        padding: 32px;
        color: #1f2937;
      }

      .header {
        text-align: center;
        font-size: 24px;
        font-weight: 700;
        color: #10b981; /* 코인 느낌의 민트색 */
        margin-bottom: 16px;
      }

      .body-text {
        font-size: 16px;
        line-height: 1.6;
        margin-bottom: 24px;
        color: #374151;
      }

      .code-box {
        background-color: #f3f4f6;
        border-radius: 8px;
        padding: 20px;
        text-align: center;
        font-size: 28px;
        font-weight: bold;
        letter-spacing: 4px;
        color: #111827;
        margin-bottom: 24px;
      }

      .footer {
        font-size: 12px;
        text-align: center;
        color: #9ca3af;
        margin-top: 32px;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">코인탐정</div>
      <p class="body-text">
        안녕하세요 👋<br />
        코인 페이백 플랫폼 <strong>코인탐정</strong>에 오신 것을 환영합니다.<br />
        아래의 인증 코드를 입력해주세요 :
      </p>
      <div class="code-box">${code}</div>
      <p class="body-text">
        인증 코드는 <strong>10분간</strong> 유효하며,<br />
        인증을 요청하지 않으셨다면 이 메일을 무시해 주세요.
      </p>
      <div class="footer">
        © 2025 코인탐정. All rights reserved.
      </div>
    </div>
  </body>
</html>
`;
