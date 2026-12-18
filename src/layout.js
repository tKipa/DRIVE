// Complete game layout, mounted dynamically by JavaScript.
module.exports = `
<div class="shell">
<header><div class="brand"><span class="mark">///</span><div><h1>DRIVE</h1><small>by JUMPRIFF</small></div></div><div class="header-right"><span class="demo">DEMO ONLY</span><div class="wallet"><small>PLAY BALANCE</small><strong id="balance">1,000.00 <span>CR</span></strong></div><button class="icon menu-icon" id="menuButton" title="Game menu" aria-label="Open game menu" aria-haspopup="dialog" aria-expanded="false"><span></span><span></span><span></span></button></div></header>
<div class="history"><span>ROUND HISTORY</span><div id="history">No completed rounds</div></div>
<main>
<section class="stage"><div class="stage-top"><div><span class="dot"></span> SPEEDOMETER <span class="muted">/ LOCAL DEMO</span></div><div id="roundId">ROUND 001</div></div>
<div class="gauge-wrap"><canvas id="gauge" aria-label="Speedometer: reverse left, zero in the center, drive right"></canvas><div class="gauge-readout"><div id="stateLabel">PLACE YOUR BETS</div><div id="multiplier">—</div><div id="stateHint">Choose one or both directions</div></div></div>
<div class="stage-bottom"><div class="directions"><span class="reverse">◀ REVERSE</span><span class="neutral">0 · CRASH</span><span class="drive">DRIVE ▶</span></div><div class="progress"><div id="progress"></div></div></div></section>
<section class="controls"><div class="mode-bar"><div class="mode-label">DIFFICULTY <span id="modeDescription">Balanced multiplier growth</span></div><div class="mode-options" role="group" aria-label="Difficulty"><button data-mode="easy">Easy</button><button data-mode="medium" aria-pressed="true">Medium</button><button data-mode="hard">Hard</button></div></div><div class="section-title"><span>ROUND CONTROLS</span><span>1–100 CR PER SIDE</span></div><div class="bet-grid" id="bets"></div></section>
<section class="session"><div class="section-title"><span>MY SESSION</span></div><div class="table-head"><span>ROUND / SIDE</span><span>STAKE</span><span>RETURN</span><span>STATUS</span></div><div id="ledger"><p class="empty">Your demo bets appear here.</p></div></section>
</main><footer><span>JUMPRIFF • DRIVE v0.3.1</span><span>Play credits only · 18+ concept demo · Target RTP 97%</span></footer>
</div>
<dialog id="modal" class="menu-drawer" aria-labelledby="modalTitle"><div class="modal-head"><button id="backMenu" class="icon" aria-label="Back to menu" hidden>‹</button><h2 id="modalTitle">GAME MENU</h2><button id="closeModal" class="icon" aria-label="Close menu">×</button></div><div id="modalBody"></div></dialog>
`;
