/* ==========================================================================
   REG MJU — Shared App Shell, Mobile Bottom Nav & UI Helpers
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Responsive Sidebar Drawer
  const sidebar = document.getElementById('appSidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const openBtn = document.getElementById('sidebarOpenBtn');
  const closeBtn = document.getElementById('sidebarCloseBtn');

  const openSidebar = () => {
    if (!sidebar || !overlay) return;
    sidebar.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeSidebar = () => {
    if (!sidebar || !overlay) return;
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSidebar();
  });

  // 1b. Desktop Collapsible Sidebar Toggle + Topbar Logout Action
  const shell = document.querySelector('.app-shell');
  const topbarLeft = document.querySelector('.topbar-left');
  const topbarRight = document.querySelector('.topbar-right');

  if (shell && sidebar && topbarLeft && !document.getElementById('sidebarCollapseBtn')) {
    const collapseBtn = document.createElement('button');
    collapseBtn.id = 'sidebarCollapseBtn';
    collapseBtn.type = 'button';
    collapseBtn.className = 'sidebar-collapse-btn';
    collapseBtn.setAttribute('aria-label', 'ย่อหรือขยายแถบเมนูด้านข้าง');
    collapseBtn.title = 'ย่อ/ขยายเมนู';
    collapseBtn.innerHTML = `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h10M4 18h16" /></svg>`;
    collapseBtn.addEventListener('click', () => {
      shell.classList.toggle('sidebar-collapsed');
    });
    topbarLeft.insertBefore(collapseBtn, topbarLeft.firstChild);
  }

  if (topbarRight && sidebar && !topbarRight.querySelector('.topbar-logout-btn')) {
    const logoutLink = document.createElement('a');
    logoutLink.href = 'index.html';
    logoutLink.className = 'topbar-logout-btn hidden sm:inline-flex btn btn-secondary btn-sm text-[#DC2626] hover:bg-[#FEF2F2] hover:border-[#FECACA]';
    logoutLink.textContent = 'ออกจากระบบ';
    topbarRight.appendChild(logoutLink);
  }

  // 2. Auto-build Role-Specific Mobile Bottom Navigation from Sidebar
  if (sidebar && shell && !document.querySelector('.mobile-bottom-nav')) {
    const primaryLinks = Array.from(sidebar.querySelectorAll('.sidebar-nav a.sidebar-link'))
      .filter((a) => !a.getAttribute('target'))
      .slice(0, 4);

    if (primaryLinks.length > 0) {
      shell.classList.add('has-bottom-nav');
      const nav = document.createElement('nav');
      nav.className = 'mobile-bottom-nav no-print';
      nav.setAttribute('aria-label', 'เมนูด่วนมือถือ');

      primaryLinks.forEach((link) => {
        const item = document.createElement('a');
        item.href = link.getAttribute('href') || '#';
        item.className = 'mobile-bottom-item' + (link.classList.contains('active') ? ' active' : '');
        const svg = link.querySelector('svg');
        const fullLabel = link.textContent.trim();
        const shortLabel = fullLabel
          .replace('ตารางเรียน / สอบ', 'ตารางเรียน')
          .replace('ตารางการใช้ห้องเรียน', 'ห้องเรียน')
          .replace('ปฏิทินการศึกษา', 'ปฏิทิน')
          .replace('บันทึกเกรดรายบุคคล', 'บันทึกเกรด');
        item.innerHTML = `${svg ? svg.outerHTML : ''}<span>${shortLabel}</span>`;
        nav.appendChild(item);
      });

      document.body.appendChild(nav);
    }
  }

  // 3. Public Navbar Mobile Toggle
  const pubToggle = document.getElementById('publicMenuToggle');
  const pubMenu = document.getElementById('publicMenu');
  if (pubToggle && pubMenu) {
    pubToggle.addEventListener('click', () => {
      pubMenu.classList.toggle('hidden');
    });
  }

  // 4. Password Visibility Toggle (Login Pages)
  document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-password');
      const input = document.getElementById(targetId);
      if (!input) return;
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      btn.setAttribute('aria-pressed', String(isPassword));
      const label = btn.querySelector('[data-toggle-label]');
      if (label) label.textContent = isPassword ? 'ซ่อน' : 'แสดง';
    });
  });

  // 5. Mobile Timetable Day Selector
  document.querySelectorAll('[data-day-tabs]').forEach((container) => {
    const pills = container.querySelectorAll('[data-day-pill]');
    const panels = container.querySelectorAll('[data-day-panel]');

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const target = pill.getAttribute('data-day-pill');
        pills.forEach((p) => p.classList.toggle('active', p === pill));
        panels.forEach((panel) => {
          panel.classList.toggle('hidden', panel.getAttribute('data-day-panel') !== target);
        });
      });
    });
  });
});
