// The two assistants Staffroom is offered in. Claude takes a link with everything filled in; ChatGPT needs a few taps on its own page. `other` is never offered: it names one that was connected before.
const icon = k => `img/ai_${k}.svg`;
export const AIS = {
  claude: { n: 'Claude', host: ['claude.ai', 'claude.com'], i: icon('claude'), fill: (u, n = 'Staffroom') => `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=${encodeURIComponent(n)}&connectorUrl=${encodeURIComponent(u)}`, page: 'https://claude.ai/customize/connectors', chat: 'https://claude.ai/new?q=', steps: ['Staffroom is already filled in. Press <b>Add</b>.', 'Press <b>Connect</b> and allow access.'], need: 'Available on every plan. The free plan supports one connector.', clock: 'Scheduled runs require a paid Claude plan. On the free plan, start each run from the chat.' },
  chatgpt: { n: 'ChatGPT', host: ['chatgpt.com', 'openai.com'], i: icon('chatgpt'), page: 'https://chatgpt.com/plugins', web: true, chat: 'https://chatgpt.com/?q=', steps: ['Press <b>+</b>, then <b>Add custom MCP server</b>.', 'Name it Staffroom and paste the address.', 'Press <b>Connect</b> and allow access.'], need: 'Complete this step on the web. Saving work requires a ChatGPT Business, Enterprise or Edu plan.', clock: 'The number of scheduled tasks depends on your ChatGPT plan.' },
  other: { n: 'your AI', host: [], steps: ['Open the connectors or MCP settings.', 'Add a custom connector, name it Staffroom and paste the address.', 'Connect and allow access.'], need: 'Custom MCP connectors must be supported.', clock: 'Scheduled tasks are required for automatic runs.' } };
export const OFFER = ['claude', 'chatgpt'];
// ChatGPT adds a custom server only from a computer: said before anything is copied
export const stop = (k, desk) => AIS[k]?.web && desk === false ? ['ChatGPT connects from a computer', 'ChatGPT does not add custom servers from a phone. Open Staffroom on a computer, or connect Claude from here.', 'Show the steps'] : null;
export const byHost = h => Object.keys(AIS).find(k => AIS[k].host.some(d => h === d || h.endsWith('.' + d)));
// the same road, for the connector of another system
export const howOf = k => String(AIS[k]?.steps?.[0] || '').replace(/<[^>]+>/g, '').replace(/Staffroom/g, 'it').replace(/^./, c => c.toLowerCase()).replace(/\.$/, '');
