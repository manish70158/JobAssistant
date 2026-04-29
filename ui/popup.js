// Popup script for JobApply Assistant

// Load settings and stats on popup open
document.addEventListener('DOMContentLoaded', async () => {
    await loadSettings();
    await loadStats();
    attachEventListeners();
});

// Load settings from chrome.storage
async function loadSettings() {
    const settings = await chrome.storage.sync.get(['autoFillEnabled', 'aiEnabled']);

    document.getElementById('autoFillEnabled').checked = settings.autoFillEnabled !== false;
    document.getElementById('aiEnabled').checked = settings.aiEnabled === true;
}

// Load application stats
async function loadStats() {
    const data = await chrome.storage.local.get(['applications']);
    const applications = data.applications || [];

    document.getElementById('appliedCount').textContent = applications.length;

    // Update status
    if (applications.length > 0) {
        document.getElementById('statusLabel').textContent = 'Active';
        document.getElementById('statusSub').textContent = `Last applied: ${getTimeAgo(applications[applications.length - 1].date)}`;
    }
}

// Get time ago helper
function getTimeAgo(timestamp) {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
}

// Attach event listeners
function attachEventListeners() {
    // Edit Profile
    document.getElementById('btnEditProfile').addEventListener('click', () => {
        chrome.tabs.create({ url: 'ui/profile.html' });
    });

    // Auto-fill current page
    document.getElementById('btnAutoFill').addEventListener('click', async () => {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        console.log('Current tab URL:', tab.url);

        if (tab.url.includes('linkedin.com') || tab.url.includes('naukri.com')) {
            try {
                const response = await chrome.tabs.sendMessage(tab.id, { action: 'autoFill' });
                console.log('Message sent, response:', response);
                showNotification('Auto-filling form...', 'success');
            } catch (error) {
                console.error('Error sending message:', error);
                showNotification('Error: ' + error.message + '. Try refreshing the page.', 'error');
            }
        } else {
            showNotification('Please navigate to LinkedIn or Naukri job page', 'error');
        }
    });

    // View applications
    document.getElementById('btnViewApplications').addEventListener('click', () => {
        chrome.tabs.create({ url: 'ui/applications.html' });
    });

    // Toggle auto-fill
    document.getElementById('autoFillEnabled').addEventListener('change', (e) => {
        chrome.storage.sync.set({ autoFillEnabled: e.target.checked });
        showNotification(
            e.target.checked ? 'Auto-fill enabled' : 'Auto-fill disabled',
            'success'
        );
    });

    // Toggle AI
    document.getElementById('aiEnabled').addEventListener('change', (e) => {
        chrome.storage.sync.set({ aiEnabled: e.target.checked });
        showNotification(
            e.target.checked ? 'AI cover letters enabled' : 'AI cover letters disabled',
            'success'
        );
    });

    // Settings
    document.getElementById('btnSettings').addEventListener('click', () => {
        chrome.tabs.create({ url: 'ui/settings.html' });
    });

    // Help
    document.getElementById('btnHelp').addEventListener('click', (e) => {
        e.preventDefault();
        chrome.tabs.create({ url: 'https://github.com/yourusername/jobapply-assistant' });
    });
}

// Show notification
function showNotification(message, type) {
    const statusSub = document.getElementById('statusSub');
    statusSub.textContent = message;

    if (type === 'success') {
        document.getElementById('statusDot').style.background = '#10b981';
    } else if (type === 'error') {
        document.getElementById('statusDot').style.background = '#ef4444';
    }

    setTimeout(() => {
        loadStats();
    }, 3000);
}
