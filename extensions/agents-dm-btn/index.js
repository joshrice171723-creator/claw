module.exports = function (api) {
  function getAgents() {
    try {
      const list = (api.config && api.config.agents && api.config.agents.list) || [];
      return list.map(a => a.id);
    } catch (e) {
      api.logger && api.logger.error('Failed to read agents config:', e);
      return [];
    }
  }

  // Page: list agents with a button to open Control UI
  api.registerHttpRoute({
    path: '/plugins/agents-dm-btn',
    auth: 'plugin',
    handler: (req, res) => {
      const agents = getAgents();
      let html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Agent Chat</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 2rem; }
    ul { list-style: none; padding: 0; }
    li { margin: 0.5rem 0; }
    .btn { padding: 0.5rem 1rem; background: #0066cc; color: white; text-decoration: none; border-radius: 4px; display: inline-block; }
  </style>
</head>
<body>
  <h1>Open Chat with Agent</h1>
  <ul>`;
      for (const id of agents) {
        html += `    <li>${id} <a class="btn" href="/" target="_blank">Open Control UI →</a></li>\n`;
      }
      html += `  </ul>
</body>
</html>`;
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
      return true;
    },
  });
};
