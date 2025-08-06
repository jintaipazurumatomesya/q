const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const app = express();
const path = require("path");

app.use(express.static("public"));

app.use("/proxy", createProxyMiddleware({
  changeOrigin: true,
  router: (req) => decodeURIComponent(req.url.slice(1)),
  pathRewrite: () => "",
  onError: (err, req, res) => {
    res.status(500).send("プロキシエラー: " + err.message);
  }
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Proxy server running on http://localhost:${PORT}`);
});
