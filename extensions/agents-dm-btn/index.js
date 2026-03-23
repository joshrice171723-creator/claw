module.exports = function (api) {
  // Helper: get list of agents from config
  function getAgents() {
    try {
      const agentsList = (api.config && api.config.agents && api.config.agents.list) || [];
      return agentsList.map(a => a.id);
    } catch (e) {
      api.logger && api.logger.error('Failed to read agents config:', e);
      return [];
    }
  }

  // Serve the main page
  api.registerHttpRoute({
    path: '/plugins/agents-dm-btn',
    auth: 'gateway',
    handler: (req, res) => {
      const agents = getAgents();
      let html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Bring Agent to Life</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 2rem; }
    ul { list-style: none; padding: 0; }
    li { margin: 0.5rem 0; }
    button { padding: 0.5rem 1rem; }
  </style>
</head>
<body>
  <h1>Agents</h1>
  <ul>`;
      for (const id of agents) {
        html += `    <li>${id} <button data-agent="${id}">Chat</button></li>\n`;
      }
      html += `  </ul>
  <script>
    document.querySelectorAll('button[data-agent]').forEach(btn => {
      btn.addEventListener('click', () => {
        const agentId = btn.getAttribute('data-agent');
        fetch('/plugins/agents-dm-btn/spawn?agent=' + encodeURIComponent(agentId), { method: 'POST' })
          .then(r => r.text())
          .then(txt => alert(txt))
          .catch(err => alert('Error: ' + err));
      });
    });
  </script>
</body>
</html>`;
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
      return true;
    },
  });

  // Spawn endpoint
  api.registerHttpRoute({
    path: '/plugins/agents-dm-btn/spawn',
    auth: 'gateway',
    handler: (req, res) => {
      const url = new URL(req.headers.referer || 'http://localhost' + req.url, 'http://localhost');
      const agentId = url.searchParams.get('agent');
      if (!agentId) {
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        res.end('Missing agent parameter');
        return true;
      }
      // Use the OpenClaw CLI to spawn a persistent thread-bound session
      const { exec } = require('child_process');
      const cmd = `openclaw sessions spawn --agent ${agentId} --mode session --thread`;
      exec(cmd, (err, stdout, stderr) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          res.end('Spawn failed: ' + (stderr || err.message));
        } else {
          res.writeHead(200, { 'Content-Type': 'text/plain' });
          res.end(`Spawning session for ${agentId}.`);
        }
      });
      // We respond asynchronously; return true to indicate we handled the request
      return true;
    },
  });
};