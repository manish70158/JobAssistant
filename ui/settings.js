// Settings page functionality

document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    setupBackButton();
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
document.getElementById('settingsForm').addEventListener('submit', saveSettings);

// Load current settings
async function loadSettings() {
    const settings = await chrome.storage.sync.get([
        'aiEnabled',
        'claudeApiKey',
        'claudeModel',
        'autoFillEnabled',
        'autoFillOnLoad',
        'saveApplications'
    ]);

    document.getElementById('aiEnabled').checked = settings.aiEnabled || false;
    document.getElementById('claudeApiKey').value = settings.claudeApiKey || '';
    document.getElementById('claudeModel').value = settings.claudeModel || 'claude-sonnet-4-6';
    document.getElementById('autoFillEnabled').checked = settings.autoFillEnabled !== false;
    document.getElementById('autoFillOnLoad').checked = settings.autoFillOnLoad || false;
    document.getElementById('saveApplications').checked = settings.saveApplications !== false;

    updateApiKeyStatus();
}

// Save settings
async function saveSettings(e) {
    e.preventDefault();

    const settings = {
        aiEnabled: document.getElementById('aiEnabled').checked,
        claudeApiKey: document.getElementById('claudeApiKey').value.trim(),
        claudeModel: document.getElementById('claudeModel').value,
        autoFillEnabled: document.getElementById('autoFillEnabled').checked,
        autoFillOnLoad: document.getElementById('autoFillOnLoad').checked,
        saveApplications: document.getElementById('saveApplications').checked
    };

    await chrome.storage.sync.set(settings);

    // Show success message
    const successMessage = document.getElementById('successMessage');
    successMessage.style.display = 'block';
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 3000);

    updateApiKeyStatus();
}

// Toggle password visibility
function togglePassword() {
    const input = document.getElementById('claudeApiKey');
    const toggle = document.querySelector('.password-toggle');

    if (input.type === 'password') {
        input.type = 'text';
        toggle.textContent = '🙈';
    } else {
        input.type = 'password';
        toggle.textContent = '👁️';
    }
}

// Update API key status indicator
function updateApiKeyStatus() {
    const apiKey = document.getElementById('claudeApiKey').value.trim();
    const statusEl = document.getElementById('apiKeyStatus');

    if (!apiKey) {
        statusEl.innerHTML = '';
        return;
    }

    if (apiKey.startsWith('sk-ant-')) {
        statusEl.innerHTML = '<span class="status-indicator status-active"></span>';
    } else {
        statusEl.innerHTML = '<span class="status-indicator status-inactive"></span>';
    }
}

// Test API key
async function testApiKey() {
    const apiKey = document.getElementById('claudeApiKey').value.trim();

    if (!apiKey) {
        alert('Please enter your Claude API key first.');
        return;
    }

    if (!apiKey.startsWith('sk-ant-')) {
        alert('Invalid API key format. Claude API keys start with "sk-ant-"');
        return;
    }

    // Show loading state
    const testButton = event.target;
    const originalText = testButton.textContent;
    testButton.textContent = 'Testing...';
    testButton.disabled = true;

    try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: document.getElementById('claudeModel').value,
                max_tokens: 50,
                messages: [{
                    role: 'user',
                    content: 'Say "API key working!" if you can read this.'
                }]
            })
        });

        if (response.ok) {
            const result = await response.json();
            alert('✅ Success! Your Claude API key is working correctly.\n\nResponse: ' + result.content[0].text);
        } else {
            const error = await response.json();
            alert('❌ API Key Test Failed\n\n' + (error.error?.message || 'Invalid API key or insufficient credits.'));
        }
    } catch (error) {
        alert('❌ Error testing API key:\n\n' + error.message);
    } finally {
        testButton.textContent = originalText;
        testButton.disabled = false;
    }
}

// Listen for API key input changes
document.getElementById('claudeApiKey').addEventListener('input', updateApiKeyStatus);
