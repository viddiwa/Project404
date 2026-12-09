cd /home/claude/pawpulse && cp ../animal-app/assets/hero.jpg . && cat > /tmp/claude-0/-home-claude/d1cbc6c6-97f7-56aa-8442-1ae22969f259/scratchpad/shot.js <<'EOF'
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto('file:///home/claude/pawpulse/welcome.html');
  await p.waitForTimeout(800);
  await p.screenshot({ path: '/tmp/claude-0/-home-claude/d1cbc6c6-97f7-56aa-8442-1ae22969f259/scratchpad/shot.png' });
  await b.close();
})();
EOF
node /tmp/claude-0/-home-claude/d1cbc6c6-97f7-56aa-8442-1ae22969f259/scratchpad/shot.js && echo ok
