const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==================== 在这里管理账号 ====================
// 改密码后，把下面的 credentialVersion 数字 +1，即可强制所有人重新登录
let credentialVersion = 7;

const accounts = [
  { username: "admin", password: "admin1234567", role: "master" },
  { username: "user1", password: "pass123", role: "sub" },
  { username: "user2", password: "pass456", role: "sub" }
];
// =====================================================

app.get('/', (req, res) => {
  res.send('TK License Server Running');
});

app.get('/login', (req, res) => {
  const username = (req.query.username || '').trim();
  const password = (req.query.password || '').trim();
  checkLogin(username, password, res);
});

app.post('/login', (req, res) => {
  const username = (req.body.username || '').trim();
  const password = (req.body.password || '').trim();
  checkLogin(username, password, res);
});

// 新增：检查当前版本（用于强制下线）
app.get('/version', (req, res) => {
  res.json({ version: credentialVersion });
});

function checkLogin(username, password, res) {
  const found = accounts.find(a => a.username === username && a.password === password);
  if (found) {
    res.json({
      success: true,
      role: found.role,
      version: credentialVersion,
      message: '登录成功'
    });
  } else {
    res.json({
      success: false,
      message: '账号或密码错误'
    });
  }
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`License server running on port ${PORT}`);
  console.log(`Current credentialVersion: ${credentialVersion}`);
});
