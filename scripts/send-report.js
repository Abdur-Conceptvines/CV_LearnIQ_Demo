// ═══════════════════════════════════════════════════════════
// Playwright Report Email Sender
// ═══════════════════════════════════════════════════════════
// Sends test report link via email after test execution
// Usage: node scripts/send-report.js [--spec <spec-name>]
//
// Prerequisites: npm install nodemailer dotenv
// Configuration: Copy .env.example to .env and fill in SMTP details

const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');

// Load environment variables from .env file
try {
  require('dotenv').config();
} catch {
  console.log('⚠️  dotenv not found. Using environment variables directly.');
}

// ─────────────────────────────────────────────────────────
// CONFIGURATION
// ─────────────────────────────────────────────────────────
const CONFIG = {
  smtp: {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
  },
  email: {
    from: process.env.EMAIL_FROM || process.env.SMTP_USER || '',
    to: process.env.EMAIL_TO || '',
  },
  report: {
    baseUrl: process.env.REPORT_BASE_URL || '',
    port: parseInt(process.env.REPORT_PORT || '9323'),
  },
};

// ─────────────────────────────────────────────────────────
// FIND LATEST REPORT
// ─────────────────────────────────────────────────────────
function findLatestReport(specFilter) {
  const reportRoot = path.join(__dirname, '..', 'playwright-report');

  if (!fs.existsSync(reportRoot)) {
    console.error('❌ No playwright-report directory found. Run tests first.');
    process.exit(1);
  }

  // Get all report folders (timestamped)
  const entries = fs.readdirSync(reportRoot, { withFileTypes: true });
  let reportDirs = entries
    .filter(e => e.isDirectory())
    .map(e => ({
      name: e.name,
      path: path.join(reportRoot, e.name),
      hasIndex: fs.existsSync(path.join(reportRoot, e.name, 'index.html')),
    }))
    .filter(d => d.hasIndex);

  // Filter by spec name if provided
  if (specFilter) {
    const filtered = reportDirs.filter(d =>
      d.name.toLowerCase().includes(specFilter.toLowerCase())
    );
    if (filtered.length > 0) reportDirs = filtered;
  }

  // Sort by name (timestamp is in the name, so alphabetical = chronological)
  reportDirs.sort((a, b) => b.name.localeCompare(a.name));

  if (reportDirs.length === 0) {
    // Fall back to root playwright-report if it has index.html
    const rootIndex = path.join(reportRoot, 'index.html');
    if (fs.existsSync(rootIndex)) {
      return { name: 'playwright-report', path: reportRoot, isRoot: true };
    }
    console.error('❌ No report with index.html found. Run tests first.');
    process.exit(1);
  }

  return reportDirs[0];
}

// ─────────────────────────────────────────────────────────
// PARSE TEST RESULTS FROM REPORT
// ─────────────────────────────────────────────────────────
function parseTestResults(reportPath) {
  const results = {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0,
    flaky: 0,
    duration: '0s',
    tests: [],
    testDetails: [],
  };

  // Try to read the JSON results file first (most accurate)
  const jsonPath = path.join(__dirname, '..', 'playwright-report', 'last-results.json');
  if (fs.existsSync(jsonPath)) {
    try {
      const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
      if (jsonData.stats) {
        results.total = jsonData.stats.expected + jsonData.stats.unexpected + jsonData.stats.skipped + jsonData.stats.flaky;
        results.passed = jsonData.stats.expected || 0;
        results.failed = jsonData.stats.unexpected || 0;
        results.skipped = jsonData.stats.skipped || 0;
        results.flaky = jsonData.stats.flaky || 0;
        results.duration = `${Math.round((jsonData.stats.duration || 0) / 1000)}s`;
      }
      // Extract individual test details
      if (jsonData.suites) {
        const extractTests = (suites) => {
          for (const suite of suites) {
            if (suite.specs) {
              for (const spec of suite.specs) {
                for (const test of (spec.tests || [])) {
                  const lastResult = test.results && test.results[test.results.length - 1];
                  results.testDetails.push({
                    title: spec.title,
                    status: test.status || (lastResult ? lastResult.status : 'unknown'),
                    duration: lastResult ? `${Math.round(lastResult.duration / 1000)}s` : '—',
                  });
                }
              }
            }
            if (suite.suites) extractTests(suite.suites);
          }
        };
        extractTests(jsonData.suites);
      }
    } catch (e) {
      console.log('⚠️  Could not parse JSON results, falling back to HTML parsing');
    }
  }

  // Fall back to HTML parsing if JSON didn't work
  if (results.total === 0) {
    const indexPath = path.join(reportPath, 'index.html');
    if (fs.existsSync(indexPath)) {
      const html = fs.readFileSync(indexPath, 'utf-8');
      const passedMatch = html.match(/(\d+)\s*passed/i);
      const failedMatch = html.match(/(\d+)\s*failed/i);
      const skippedMatch = html.match(/(\d+)\s*skipped/i);
      const flakyMatch = html.match(/(\d+)\s*flaky/i);
      if (passedMatch) results.passed = parseInt(passedMatch[1]);
      if (failedMatch) results.failed = parseInt(failedMatch[1]);
      if (skippedMatch) results.skipped = parseInt(skippedMatch[1]);
      if (flakyMatch) results.flaky = parseInt(flakyMatch[1]);
      results.total = results.passed + results.failed + results.skipped + results.flaky;
    }
  }

  // Also check test-results directory for individual test data
  const testResultsDir = path.join(__dirname, '..', 'test-results');
  if (fs.existsSync(testResultsDir)) {
    const testDirs = fs.readdirSync(testResultsDir, { withFileTypes: true })
      .filter(e => e.isDirectory());

    for (const dir of testDirs) {
      const testDir = path.join(testResultsDir, dir.name);
      const hasVideo = fs.existsSync(path.join(testDir, 'video.webm'));
      const attachDir = path.join(testDir, 'attachments');
      const hasAttachments = fs.existsSync(attachDir);

      let screenshotCount = 0;
      if (hasAttachments) {
        screenshotCount = fs.readdirSync(attachDir)
          .filter(f => f.endsWith('.png') || f.endsWith('.jpg')).length;
      }

      results.tests.push({
        name: dir.name,
        hasVideo,
        screenshotCount,
      });
    }
  }

  return results;
}

// ─────────────────────────────────────────────────────────
// GET LOCAL IP ADDRESS
// ─────────────────────────────────────────────────────────
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

// ─────────────────────────────────────────────────────────
// SERVE REPORT (static file server)
// ─────────────────────────────────────────────────────────
function serveReport(reportPath, port) {
  const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.webm': 'video/webm',
    '.svg': 'image/svg+xml',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.ico': 'image/x-icon',
    '.md': 'text/markdown',
    '.webp': 'image/webp',
    '.mp4': 'video/mp4',
    '.zip': 'application/zip',
  };

  const server = http.createServer((req, res) => {
    let filePath = path.join(reportPath, decodeURIComponent(req.url === '/' ? '/index.html' : req.url));

    // Security: prevent directory traversal
    if (!filePath.startsWith(reportPath)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    // If it's a directory, serve index.html
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }

    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    const content = fs.readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });

  server.listen(port, '0.0.0.0', () => {
    const localIP = getLocalIP();
    console.log(`\n🌐 Report server running:`);
    console.log(`   Local:   http://localhost:${port}`);
    console.log(`   Network: http://${localIP}:${port}`);
    console.log(`\n   Press Ctrl+C to stop the server\n`);
  });

  return server;
}

// ─────────────────────────────────────────────────────────
// BUILD EMAIL HTML
// ─────────────────────────────────────────────────────────
function buildEmailHTML(reportName, reportUrl, results) {
  const statusIcon = results.failed > 0 ? '❌' : '✅';
  const statusText = results.failed > 0 ? 'FAILED' : 'PASSED';
  const statusColor = results.failed > 0 ? '#e74c3c' : '#27ae60';
  const now = new Date().toLocaleString();

  // Build per-test status rows from JSON data
  const statusColors = {
    expected: '#27ae60', passed: '#27ae60',
    unexpected: '#e74c3c', failed: '#e74c3c',
    skipped: '#f39c12',
    flaky: '#e67e22',
  };
  const statusLabels = {
    expected: '✅ Passed', passed: '✅ Passed',
    unexpected: '❌ Failed', failed: '❌ Failed',
    skipped: '⏭️ Skipped',
    flaky: '⚠️ Flaky',
  };

  const testDetailRows = results.testDetails.map(t => {
    const color = statusColors[t.status] || '#999';
    const label = statusLabels[t.status] || t.status;
    return `
      <tr>
        <td style="padding: 8px 12px; border-bottom: 1px solid #eee; font-size: 13px;">${t.title}</td>
        <td style="padding: 8px 12px; border-bottom: 1px solid #eee; text-align: center; color: ${color}; font-weight: 600;">${label}</td>
        <td style="padding: 8px 12px; border-bottom: 1px solid #eee; text-align: center; font-size: 12px; color: #666;">${t.duration}</td>
      </tr>`;
  }).join('');

  const testArtifactRows = results.tests.map(t => {
    const videoIcon = t.hasVideo ? '🎬' : '—';
    const screenshotIcon = t.screenshotCount > 0 ? `📸 ${t.screenshotCount}` : '—';
    return `
      <tr>
        <td style="padding: 8px 12px; border-bottom: 1px solid #eee; font-size: 13px;">${t.name}</td>
        <td style="padding: 8px 12px; border-bottom: 1px solid #eee; text-align: center;">${videoIcon}</td>
        <td style="padding: 8px 12px; border-bottom: 1px solid #eee; text-align: center;">${screenshotIcon}</td>
      </tr>`;
  }).join('');

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: 'Segoe UI', Arial, sans-serif; background: #f5f6fa; margin: 0; padding: 20px;">
  <div style="max-width: 700px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.08);">

    <!-- Header -->
    <div style="background: ${statusColor}; padding: 28px 32px; color: white;">
      <h1 style="margin: 0; font-size: 22px;">${statusIcon} Playwright Test Report — ${statusText}</h1>
      <p style="margin: 8px 0 0; opacity: 0.9; font-size: 14px;">${reportName} &bull; ${now}</p>
    </div>

    <!-- Summary Cards -->
    <div style="padding: 24px 32px;">
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td style="text-align: center; padding: 12px;">
            <div style="background: #f0faf0; border-radius: 8px; padding: 16px;">
              <div style="font-size: 28px; font-weight: bold; color: #27ae60;">${results.passed}</div>
              <div style="font-size: 12px; color: #666; margin-top: 4px;">PASSED</div>
            </div>
          </td>
          <td style="text-align: center; padding: 12px;">
            <div style="background: ${results.failed > 0 ? '#fdf0f0' : '#f5f5f5'}; border-radius: 8px; padding: 16px;">
              <div style="font-size: 28px; font-weight: bold; color: ${results.failed > 0 ? '#e74c3c' : '#999'};">${results.failed}</div>
              <div style="font-size: 12px; color: #666; margin-top: 4px;">FAILED</div>
            </div>
          </td>
          <td style="text-align: center; padding: 12px;">
            <div style="background: #f5f5f5; border-radius: 8px; padding: 16px;">
              <div style="font-size: 28px; font-weight: bold; color: #f39c12;">${results.skipped}</div>
              <div style="font-size: 12px; color: #666; margin-top: 4px;">SKIPPED</div>
            </div>
          </td>
          <td style="text-align: center; padding: 12px;">
            <div style="background: #f5f5f5; border-radius: 8px; padding: 16px;">
              <div style="font-size: 28px; font-weight: bold; color: #3498db;">${results.total}</div>
              <div style="font-size: 12px; color: #666; margin-top: 4px;">TOTAL</div>
            </div>
          </td>
        </tr>
      </table>
    </div>

    <!-- Report Link -->
    <div style="padding: 0 32px 24px; text-align: center;">
      <a href="${reportUrl}" target="_blank"
         style="display: inline-block; background: ${statusColor}; color: white; padding: 14px 40px;
                border-radius: 8px; text-decoration: none; font-size: 16px; font-weight: 600;
                box-shadow: 0 2px 8px rgba(0,0,0,0.15);">
        📊 View Full Report (Screenshots & Videos)
      </a>
      <p style="margin: 12px 0 0; font-size: 12px; color: #999;">
        Click the button above to view detailed results with screenshots and videos
      </p>
    </div>

    <!-- Test Details Table -->
    ${results.testDetails.length > 0 ? `
    <div style="padding: 0 32px 24px;">
      <h3 style="margin: 0 0 12px; font-size: 15px; color: #333;">Test Results</h3>
      <table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #eee; border-radius: 8px; overflow: hidden;">
        <thead>
          <tr style="background: #f8f9fa;">
            <th style="padding: 10px 12px; text-align: left; font-size: 12px; color: #666;">Test Case</th>
            <th style="padding: 10px 12px; text-align: center; font-size: 12px; color: #666;">Status</th>
            <th style="padding: 10px 12px; text-align: center; font-size: 12px; color: #666;">Duration</th>
          </tr>
        </thead>
        <tbody>${testDetailRows}</tbody>
      </table>
    </div>` : ''}

    <!-- Test Artifacts Table -->
    ${results.tests.length > 0 ? `
    <div style="padding: 0 32px 24px;">
      <h3 style="margin: 0 0 12px; font-size: 15px; color: #333;">Test Artifacts (Videos & Screenshots)</h3>
      <table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #eee; border-radius: 8px; overflow: hidden;">
        <thead>
          <tr style="background: #f8f9fa;">
            <th style="padding: 10px 12px; text-align: left; font-size: 12px; color: #666;">Test Case</th>
            <th style="padding: 10px 12px; text-align: center; font-size: 12px; color: #666;">Video</th>
            <th style="padding: 10px 12px; text-align: center; font-size: 12px; color: #666;">Screenshots</th>
          </tr>
        </thead>
        <tbody>${testArtifactRows}</tbody>
      </table>
    </div>` : ''}

    <!-- Footer -->
    <div style="background: #f8f9fa; padding: 16px 32px; text-align: center; border-top: 1px solid #eee;">
      <p style="margin: 0; font-size: 12px; color: #999;">
        LearnIQ Playwright Test Automation &bull; Report generated on ${now}
      </p>
      <p style="margin: 4px 0 0; font-size: 11px; color: #bbb;">
        Report link: <a href="${reportUrl}" style="color: #3498db;">${reportUrl}</a>
      </p>
    </div>

  </div>
</body>
</html>`;
}

// ─────────────────────────────────────────────────────────
// SEND EMAIL
// ─────────────────────────────────────────────────────────
async function sendEmail(reportName, reportUrl, results) {
  if (!CONFIG.smtp.user || !CONFIG.smtp.pass) {
    console.error('❌ SMTP credentials not configured.');
    console.error('   Copy .env.example to .env and fill in SMTP_USER and SMTP_PASS');
    process.exit(1);
  }

  if (!CONFIG.email.to) {
    console.error('❌ EMAIL_TO not configured in .env');
    process.exit(1);
  }

  const transporter = nodemailer.createTransport({
    host: CONFIG.smtp.host,
    port: CONFIG.smtp.port,
    secure: CONFIG.smtp.port === 465,
    auth: {
      user: CONFIG.smtp.user,
      pass: CONFIG.smtp.pass,
    },
  });

  const statusEmoji = results.failed > 0 ? '❌' : '✅';
  const statusText = results.failed > 0 ? 'FAILED' : 'PASSED';
  const subject = `${statusEmoji} Playwright Test Report: ${statusText} — ${results.passed}/${results.total} passed | ${reportName}`;

  const htmlBody = buildEmailHTML(reportName, reportUrl, results);

  const mailOptions = {
    from: `"LearnIQ Test Reporter" <${CONFIG.email.from}>`,
    to: CONFIG.email.to,
    subject,
    html: htmlBody,
  };

  console.log(`\n📧 Sending report email...`);
  console.log(`   From: ${CONFIG.email.from}`);
  console.log(`   To:   ${CONFIG.email.to}`);

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent successfully!`);
    console.log(`   Message ID: ${info.messageId}`);
  } catch (error) {
    console.error(`❌ Failed to send email: ${error.message}`);
    if (error.message.includes('Invalid login')) {
      console.error('   💡 For Gmail, use an App Password: Google Account → Security → App Passwords');
    }
    process.exit(1);
  }
}

// ─────────────────────────────────────────────────────────
// MAIN
// ─────────────────────────────────────────────────────────
async function main() {
  console.log('═══════════════════════════════════════════════');
  console.log('  📊 Playwright Report Emailer');
  console.log('═══════════════════════════════════════════════');

  // Parse CLI args
  const args = process.argv.slice(2);
  const specIdx = args.indexOf('--spec');
  const specFilter = specIdx >= 0 ? args[specIdx + 1] : null;
  const serveOnly = args.includes('--serve');
  const emailOnly = args.includes('--email-only');

  // Find the latest report
  const report = findLatestReport(specFilter);
  console.log(`\n📁 Latest report: ${report.name}`);
  console.log(`   Path: ${report.path}`);

  // Parse test results
  const results = parseTestResults(report.path);
  console.log(`\n📊 Test Results:`);
  console.log(`   Total: ${results.total} | Passed: ${results.passed} | Failed: ${results.failed} | Skipped: ${results.skipped}`);
  console.log(`   Test artifacts: ${results.tests.length} test folders`);
  console.log(`   Videos: ${results.tests.filter(t => t.hasVideo).length} | Screenshots: ${results.tests.reduce((sum, t) => sum + t.screenshotCount, 0)}`);

  // Determine report URL
  const localIP = getLocalIP();
  const port = CONFIG.report.port;
  const reportSubPath = report.isRoot ? '' : `/${report.name}`;
  const reportUrl = CONFIG.report.baseUrl
    ? `${CONFIG.report.baseUrl}${reportSubPath}`
    : `http://${localIP}:${port}`;

  if (!emailOnly) {
    // Start serving the report
    const servePath = report.path;
    const server = serveReport(servePath, port);

    if (!serveOnly) {
      // Send email after server is ready
      await new Promise(resolve => setTimeout(resolve, 1000));
      await sendEmail(report.name, reportUrl, results);

      console.log(`\n═══════════════════════════════════════════════`);
      console.log(`  🌐 Report server is running at: ${reportUrl}`);
      console.log(`  📧 Email sent with report link`);
      console.log(`  ⏹️  Press Ctrl+C to stop the server`);
      console.log(`═══════════════════════════════════════════════\n`);
    }
  } else {
    // Email only mode (report must already be hosted)
    if (!CONFIG.report.baseUrl) {
      console.error('❌ --email-only requires REPORT_BASE_URL in .env');
      process.exit(1);
    }
    await sendEmail(report.name, reportUrl, results);
  }
}

main().catch(console.error);
