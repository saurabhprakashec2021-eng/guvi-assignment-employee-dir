const express = require('express');

const app = express();
const HOST = process.env.HOST || '127.0.0.1';
const PORT = process.env.PORT || 3000;
const APP_NAME = 'Employee Directory';
const APP_VERSION = process.env.APP_VERSION || '1.0.0';


// Parse HTML form submissions and JSON payloads
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// In-memory employee data
const employees = [
  { id: 1, name: 'Aarav Sharma', department: 'Cloud Engineering' },
  { id: 2, name: 'Priya Nair', department: 'DevOps' },
  { id: 3, name: 'Rohan Verma', department: 'Site Reliability' }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderDirectoryPage(errorMessage = '') {
  const rows = employees
    .map(
      (emp) => `
      <tr>
        <td>${emp.id}</td>
        <td>${escapeHtml(emp.name)}</td>
        <td>${escapeHtml(emp.department)}</td>
      </tr>`
    )
    .join('');

  const errorBanner = errorMessage
    ? `<p style="color: #b00020; font-weight: bold;">${escapeHtml(errorMessage)}</p>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Employee Directory</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 720px; margin: 40px auto; padding: 0 16px; color: #222; }
    h1 { border-bottom: 2px solid #0066cc; padding-bottom: 8px; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
    th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
    th { background-color: #f4f6f8; }
    form { margin-top: 24px; padding: 16px; background: #f9f9f9; border: 1px solid #ddd; }
    input { padding: 8px; margin-right: 8px; }
    button { padding: 8px 14px; background: #0066cc; color: #fff; border: none; cursor: pointer; }
  </style>
</head>
<body>
  <h1>Employee Directory</h1>
  <p>Welcome to the company Employee Directory.</p>
  ${errorBanner}
  <table>
    <thead>
      <tr><th>ID</th><th>Name</th><th>Department</th></tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>

  <form method="POST" action="/employees">
    <h3>Add Employee</h3>
    <input type="text" name="name" placeholder="Full Name" required />
    <input type="text" name="department" placeholder="Department" required />
    <button type="submit">Add</button>
  </form>
</body>
</html>`;
}

app.get('/', (req, res) => {
  res.send(renderDirectoryPage());
});

app.get('/employees', (req, res) => {
  res.json(employees);
});

app.post('/employees', (req, res) => {
  const name = (req.body.name || '').trim();
  const department = (req.body.department || '').trim();

  if (!name || !department) {
    return res
      .status(400)
      .send(renderDirectoryPage('Validation error: Both name and department are required.'));
  }

  employees.push({
    id: employees.length + 1,
    name,
    department
  });

  return res.redirect('/');
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    app: APP_NAME,
    version: APP_VERSION
  });
});

app.listen(PORT, HOST, () => {
  console.log(`Employee Directory listening at http://${HOST}:${PORT}`);
});
