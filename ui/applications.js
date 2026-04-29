// Applications tracking page script

let allApplications = [];

document.addEventListener('DOMContentLoaded', () => {
    loadApplications();
    setupBackButton();
    document.getElementById('searchInput').addEventListener('input', filterApplications);
    document.getElementById('btnExport').addEventListener('click', exportToCSV);
});

// Setup back button
function setupBackButton() {
    const backButton = document.getElementById('backButton');
    if (backButton) {
        backButton.addEventListener('click', (e) => {
            e.preventDefault();

            // Navigate back to popup page
            window.location.href = 'popup.html';
        });
    }
}

// Load applications from storage
async function loadApplications() {
    const data = await chrome.storage.local.get(['applications']);
    allApplications = data.applications || [];

    displayApplications(allApplications);
    updateStats(allApplications);
}

// Display applications
function displayApplications(applications) {
    const listElement = document.getElementById('applicationsList');

    if (applications.length === 0) {
        listElement.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <h2>No applications yet</h2>
                <p>Start applying to jobs and they'll appear here</p>
            </div>
        `;
        return;
    }

    listElement.innerHTML = applications
        .sort((a, b) => b.date - a.date)
        .map(app => createApplicationCard(app))
        .join('');
}

// Create application card HTML
function createApplicationCard(app) {
    const date = new Date(app.date);
    const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    const platformClass = app.platform === 'LinkedIn' ? 'platform-linkedin' : 'platform-naukri';

    return `
        <div class="application-card">
            <div class="app-header">
                <div>
                    <div class="app-title">${app.jobTitle || 'Job Title'}</div>
                    <div class="app-company">${app.company || 'Company Name'}</div>
                </div>
                <div class="app-date">${formattedDate}</div>
            </div>
            <div class="app-details">
                <div class="app-detail-item">
                    <span>📍</span>
                    <span>${app.location || 'Location not specified'}</span>
                </div>
                ${app.experience ? `
                <div class="app-detail-item">
                    <span>💼</span>
                    <span>${app.experience}</span>
                </div>
                ` : ''}
                ${app.salary ? `
                <div class="app-detail-item">
                    <span>💰</span>
                    <span>${app.salary}</span>
                </div>
                ` : ''}
                <div class="app-detail-item">
                    <span class="platform-badge ${platformClass}">${app.platform}</span>
                </div>
            </div>
            ${app.url ? `
            <div style="margin-top: 12px;">
                <a href="${app.url}" target="_blank" class="btn-link">View Job Posting →</a>
            </div>
            ` : ''}
        </div>
    `;
}

// Update statistics
function updateStats(applications) {
    document.getElementById('totalApplications').textContent = applications.length;

    const now = Date.now();
    const weekAgo = now - (7 * 24 * 60 * 60 * 1000);
    const monthAgo = now - (30 * 24 * 60 * 60 * 1000);

    const thisWeek = applications.filter(app => app.date >= weekAgo).length;
    const thisMonth = applications.filter(app => app.date >= monthAgo).length;

    document.getElementById('thisWeek').textContent = thisWeek;
    document.getElementById('thisMonth').textContent = thisMonth;
}

// Filter applications by search
function filterApplications(e) {
    const searchTerm = e.target.value.toLowerCase();

    const filtered = allApplications.filter(app => {
        return (
            (app.jobTitle || '').toLowerCase().includes(searchTerm) ||
            (app.company || '').toLowerCase().includes(searchTerm) ||
            (app.location || '').toLowerCase().includes(searchTerm)
        );
    });

    displayApplications(filtered);
}

// Export to CSV
function exportToCSV() {
    if (allApplications.length === 0) {
        alert('No applications to export');
        return;
    }

    const headers = ['Date', 'Job Title', 'Company', 'Location', 'Experience', 'Salary', 'Platform', 'URL'];
    const rows = allApplications.map(app => {
        const date = new Date(app.date).toLocaleDateString('en-US');
        return [
            date,
            app.jobTitle || '',
            app.company || '',
            app.location || '',
            app.experience || '',
            app.salary || '',
            app.platform || '',
            app.url || ''
        ].map(field => `"${field}"`).join(',');
    });

    const csv = [headers.join(','), ...rows].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `job-applications-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}
