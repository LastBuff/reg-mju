/* ==========================================================================
   REG MJU — Shared App Shell & UI Helpers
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

  // 2. Public Navbar Mobile Toggle
  const pubToggle = document.getElementById('publicMenuToggle');
  const pubMenu = document.getElementById('publicMenu');
  if (pubToggle && pubMenu) {
    pubToggle.addEventListener('click', () => {
      pubMenu.classList.toggle('hidden');
    });
  }

  // 3. Password Visibility Toggle (Login Pages)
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
});
