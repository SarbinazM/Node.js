const http = require("http");

const PORT = process.env.PORT || 3000;

const profile = {
  ism: "Sarbinaz",
  username: "SarbinazM",
  yosh: 14,
  manzil: "Chimboy shahri, Chimboy tumani, Aydosbiy ovuli",
  qiziqishlar: [
    "Tennis (haftasiga 5 marta)",
    "Dasturlash",
    "Backend dasturlash"
  ],
  talim: "Al-Xorazmiy vorislari maktabi"
};

const server = http.createServer((req, res) => {
  if (req.url === "/api/profile") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ status: "ok", data: profile }, null, 2));
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`
    <!DOCTYPE html>
    <html lang="uz">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${profile.ism} — Node.js Backend</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: #f4f7fb;
          color: #1f2937;
          margin: 0;
          padding: 40px 16px;
        }
        .card {
          max-width: 600px;
          margin: 0 auto;
          background: #ffffff;
          border-radius: 12px;
          padding: 28px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
        }
        h1 { margin-top: 0; color: #0f766e; }
        .badge {
          display: inline-block;
          background: #ccfbf1;
          color: #0f766e;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: bold;
        }
        ul { padding-left: 20px; }
        a { color: #0284c7; text-decoration: none; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="card">
        <span class="badge">Node.js Server</span>
        <h1>Assalomu alaykum! Men ${profile.ism} (${profile.username})</h1>
        <p><strong>Yosh:</strong> ${profile.yosh}</p>
        <p><strong>Manzil:</strong> ${profile.manzil}</p>
        <p><strong>Ta'lim:</strong> ${profile.talim}</p>
        <p><strong>Qiziqishlar:</strong></p>
        <ul>
          ${profile.qiziqishlar.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <p>JSON API ni ko‘rish: <a href="/api/profile">/api/profile</a></p>
      </div>
    </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log(`Server ishga tushdi: http://localhost:${PORT}`);
});
