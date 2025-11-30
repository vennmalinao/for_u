const http = require("http");
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });

  const html = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Digital Love Letter 💌</title>
    <style>
      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        padding: 0;
        background: #1e3c72;
        background: linear-gradient(135deg, #1e3c72, #2a5298);
        font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
        color: #fff;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        overflow: hidden;
      }

      .envelope {
        width: 480px;
        max-width: 90%;
        background: #ffffff;
        color: #333;
        padding: 25px 35px 30px;
        border-radius: 14px;
        box-shadow: 0px 10px 28px rgba(0, 0, 0, 0.35);
        position: relative;
        animation: fadeIn 1.2s ease-out;
      }

      .envelope::before {
        content: "💌";
        font-size: 48px;
        position: absolute;
        top: -38px;
        left: 50%;
        transform: translateX(-50%);
        transition: transform 0.4s ease, top 0.4s ease, content 0.4s ease;
      }

      .envelope.opened::before {
        content: "📨";
        top: -42px;
        transform: translateX(-50%) scale(1.05);
      }

      h2 {
        text-align: center;
        margin-top: 10px;
        margin-bottom: 6px;
        color: #1e3c72;
      }

      .subtitle {
        text-align: center;
        font-size: 13px;
        color: #666;
        margin-bottom: 20px;
      }

      p {
        line-height: 1.6;
        font-size: 15px;
      }

      #letterContent {
        min-height: 180px;
        font-size: 15px;
        line-height: 1.6;
        white-space: pre-wrap;
      }

      .open-btn {
        display: inline-block;
        margin: 10px auto 0;
        padding: 10px 24px;
        border-radius: 999px;
        border: none;
        background: #1e3c72;
        color: #fff;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: block;
        transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
      }

      .open-btn:hover {
        transform: translateY(-1px);
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
        background: #26457e;
      }

      .open-btn:active {
        transform: translateY(1px);
        box-shadow: 0 3px 8px rgba(0, 0, 0, 0.25);
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      /* Floating hearts background */
      .hearts {
        position: fixed;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: -1;
      }

      .heart {
        position: absolute;
        bottom: -50px;
        font-size: 22px;
        opacity: 0.75;
        animation: floatUp 8s linear infinite;
      }

      @keyframes floatUp {
        0% {
          transform: translateY(0) translateX(0) scale(1);
          opacity: 0;
        }
        20% {
          opacity: 0.9;
        }
        100% {
          transform: translateY(-120vh) translateX(20px) scale(1.3);
          opacity: 0;
        }
      }

      .heart:nth-child(1) {
        left: 10%;
        animation-delay: 0s;
      }
      .heart:nth-child(2) {
        left: 25%;
        animation-delay: 1.5s;
        animation-duration: 9s;
      }
      .heart:nth-child(3) {
        left: 40%;
        animation-delay: 0.8s;
      }
      .heart:nth-child(4) {
        left: 55%;
        animation-delay: 2.3s;
        animation-duration: 7s;
      }
      .heart:nth-child(5) {
        left: 70%;
        animation-delay: 1.1s;
      }
      .heart:nth-child(6) {
        left: 85%;
        animation-delay: 2.9s;
        animation-duration: 8.5s;
      }
      .heart:nth-child(7) {
        left: 50%;
        animation-delay: 4s;
        animation-duration: 10s;
      }
      .heart:nth-child(8) {
        left: 15%;
        animation-delay: 3.2s;
        animation-duration: 9.5s;
      }
    </style>
  </head>

  <body>
    <div class="hearts">
      <span class="heart">💙</span>
      <span class="heart">💜</span>
      <span class="heart">💖</span>
      <span class="heart">💙</span>
      <span class="heart">💜</span>
      <span class="heart">💖</span>
      <span class="heart">💙</span>
      <span class="heart">💜</span>
    </div>

    <div class="envelope">
      <h2>My Love Letter for You 💙</h2>
      <div class="subtitle">Click the button to open the envelope and read my heart.</div>

      <div id="letterContent"></div>

      <button id="openBtn" class="open-btn">Open Envelope</button>
    </div>

    <script>
      document.addEventListener("DOMContentLoaded", function () {
        const openBtn = document.getElementById("openBtn");
        const letterContent = document.getElementById("letterContent");
        const envelope = document.querySelector(".envelope");

        const fullText =
          "Hello baby, good evening. I just want to give you this simple letter to ask for forgiveness and to let you know how important you are in my life. I know we’ve had a lot of misunderstandings and arguments, and lately we’ve ended up saying hurtful words to each other. I have many faults, and I know there are things I’ve done wrong. I promise that day by day, I will improve. I will learn from every conflict we go through.\n\n" +
          "I also want you to know that you are the person I will keep forever in my heart—someone I will never want to share with anyone else. Thank you for your genuine love and care for me. I truly appreciate everything you do for our relationship. I want to keep you forever, marry you, and achieve all our dreams together.\n\n" +
          "I will always keep my promises to you and to our relationship, with all my heart and soul. I am so grateful to have you. I will always love you and always support you. Just remember, I am always here by your side. I will never leave, and I will never love anyone else. I love you so much, baby.";

        let index = 0;
        const typingSpeed = 35; // ms per character

        function typeWriter() {
          if (index < fullText.length) {
            const char = fullText.charAt(index);

            if (char === "\\n") {
              // newline character -> line break
              letterContent.innerHTML += "<br />";
            } else {
              letterContent.innerHTML += char;
            }

            index++;
            setTimeout(typeWriter, typingSpeed);
          }
        }

        openBtn.addEventListener("click", function () {
          openBtn.style.display = "none";
          envelope.classList.add("opened");
          letterContent.innerHTML = "";
          index = 0;
          typeWriter();
        });
      });
    </script>
  </body>
  </html>
  `;

  res.end(html);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
