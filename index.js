// Dark/Light Mode
const toggleBtn = document.getElementById('toggle-theme');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  toggleBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// Sidebar Navigation
const menuItems = document.querySelectorAll('#menu li');
const pageContent = document.getElementById('page-content');

menuItems.forEach(item => {
  item.addEventListener('click', () => {
    document.querySelector('#menu li.active').classList.remove('active');
    item.classList.add('active');
    loadPage(item.getAttribute('data-page'));
  });
});

// Load Pages
function loadPage(page) {
  if (page === 'home') {
    pageContent.innerHTML = `
      <div class="page">
        <h1>Welcome to ProDash</h1>
        <p>Quick overview of your system.</p>
        <canvas id="homeChart"></canvas>
      </div>
    `;
    setTimeout(renderHomeChart, 50);
  }
  else if (page === 'analytics') {
    pageContent.innerHTML = `
      <div class="page">
        <h1>Analytics</h1>
        <p>Website traffic and performance metrics.</p>
        <canvas id="analyticsChart"></canvas>
      </div>
    `;
    setTimeout(renderAnalyticsChart, 50);
  }
  else if (page === 'reports') {
    pageContent.innerHTML = `
      <div class="page">
        <h1>Reports</h1>
        <p>Monthly performance summary.</p>
        <canvas id="reportsChart"></canvas>
      </div>
    `;
    setTimeout(renderReportsChart, 50);
  }
  else if (page === 'settings') {
    pageContent.innerHTML = `
      <div class="page">
        <h1>Settings</h1>
        <label>
          <input type="checkbox" id="darkModeToggle"> Enable Dark Mode
        </label>
      </div>
    `;
    document.getElementById('darkModeToggle').checked = document.body.classList.contains('dark-mode');
    document.getElementById('darkModeToggle').addEventListener('change', e => {
      document.body.classList.toggle('dark-mode', e.target.checked);
    });
  }
}

// Charts
function renderHomeChart() {
  new Chart(document.getElementById('homeChart'), {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      datasets: [{
        label: 'Visitors',
        data: [120, 200, 180, 300, 250],
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99,102,241,0.3)',
        fill: true,
        tension: 0.4
      }]
    }
  });
}

function renderAnalyticsChart() {
  new Chart(document.getElementById('analyticsChart'), {
    type: 'bar',
    data: {
      labels: ['Facebook', 'Google', 'Twitter', 'Instagram'],
      datasets: [{
        label: 'Traffic Sources',
        data: [500, 700, 300, 400],
        backgroundColor: ['#6366f1', '#3b82f6', '#f59e0b', '#10b981']
      }]
    }
  });
}

function renderReportsChart() {
  new Chart(document.getElementById('reportsChart'), {
    type: 'pie',
    data: {
      labels: ['Product A', 'Product B', 'Product C'],
      datasets: [{
        label: 'Sales Share',
        data: [45, 30, 25],
        backgroundColor: ['#6366f1', '#3b82f6', '#10b981']
      }]
    }
  });
}

// Load default page
loadPage('home');
