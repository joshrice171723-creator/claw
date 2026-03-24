/**
 * Global Bootstrap Plugin
 * 
 * Auto-injects GLOBAL_AGENTS.md into every agent session startup.
 * Ensures all agents follow global directives without manual instruction in each AGENTS.md.
 */

const fs = require('fs');
const path = require('path');

const GLOBAL_AGENTS_PATH = path.expand('~/.openclaw/shared/GLOBAL_AGENTS.md');

module.exports = {
  id: 'global-bootstrap',
  name: 'Global Bootstrap',
  
  register(api) {
    // Hook into agent startup to inject GLOBAL_AGENTS.md
    api.registerHook('agent:startup', async (context) => {
      try {
        // Check if GLOBAL_AGENTS.md exists
        if (!fs.existsSync(GLOBAL_AGENTS_PATH)) {
          console.warn('[global-bootstrap] GLOBAL_AGENTS.md not found at', GLOBAL_AGENTS_PATH);
          return;
        }

        // Read the global agents file
        const globalContent = fs.readFileSync(GLOBAL_AGENTS_PATH, 'utf8');
        
        // Inject it as a system message before the user's prompt
        if (context.messages && Array.isArray(context.messages)) {
          // Prepend GLOBAL_AGENTS content as a system message
          context.messages.unshift({
            role: 'system',
            content: `[GLOBAL DIRECTIVES]\n\n${globalContent}\n\n[END GLOBAL DIRECTIVES]\n\n---\n`
          });
        }

        console.log('[global-bootstrap] Injected GLOBAL_AGENTS.md for agent:', context.agentId);
      } catch (err) {
        console.error('[global-bootstrap] Error injecting GLOBAL_AGENTS.md:', err.message);
      }
    });

    // Also hook into prompt processing to ensure it's included
    api.registerHook('agent:beforePrompt', async (context) => {
      try {
        if (!fs.existsSync(GLOBAL_AGENTS_PATH)) {
          return;
        }

        const globalContent = fs.readFileSync(GLOBAL_AGENTS_PATH, 'utf8');
        
        // Prepend to system context if available
        if (context.systemPrompt) {
          context.systemPrompt = `[GLOBAL DIRECTIVES]\n\n${globalContent}\n\n[END GLOBAL DIRECTIVES]\n\n---\n\n${context.systemPrompt}`;
        }
      } catch (err) {
        console.error('[global-bootstrap] Error in beforePrompt hook:', err.message);
      }
    });
  }
};
