const express = require('express');

const app = express();
const HOST = process.env.HOST || '127.0.0.1';
const PORT = process.env.PORT || 3000;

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

function renderDirectoryPage() {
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
  </style>
</head>
<body>
  <h1>Employee Directory</h1>
  <p>Welcome to the company Employee Directory.</p>
  <table>
    <thead>
      <tr><th>ID</th><th>Name</th><th>Department</th></tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
</body>
</html>`;
}

app.get('/', (req, res) => {
  res.send('<h1>Employee Directory</h1><p>Initial project scaffold is running.</p>');
});

app.listen(PORT, HOST, () => {
  console.log(`Employee Directory listening at http://${HOST}:${PORT}`);
});
