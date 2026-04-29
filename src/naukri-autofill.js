// Naukri.com Auto-fill Content Script

console.log('JobApply Assistant: Naukri script loaded');

// Listen for messages from popup/background
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('Naukri script received message:', message);

    if (message.action === 'autoFill') {
        autoFillNaukriForm();
        sendResponse({ success: true, message: 'Auto-fill started' });
        return true; // Keep channel open for async response
    }
});

// Check if auto-fill is enabled on page load
chrome.runtime.sendMessage({ action: 'getSettings' }, (settings) => {
    if (settings.autoFillEnabled && isJobApplicationPage()) {
        setTimeout(() => autoFillNaukriForm(), 2000);
    }
});

// Check if current page is a job application
function isJobApplicationPage() {
    return window.location.href.includes('/job-listings-') ||
           document.querySelector('.apply-button') !== null ||
           document.querySelector('button[title="Apply"]') !== null;
}

// Main auto-fill function
async function autoFillNaukriForm() {
    try {
        showNotification('Starting auto-fill...', 'info');

        // Get user profile from background
        const userProfile = await new Promise((resolve) => {
            chrome.runtime.sendMessage({ action: 'getUserProfile' }, resolve);
        });

        if (!userProfile.name) {
            showNotification('Please set up your profile first', 'error');
            return;
        }

        // Click apply button if not already on application form
        const applyButton = document.querySelector('.apply-button, button[title="Apply"]');
        if (applyButton && !document.querySelector('form.application-form')) {
            applyButton.click();
            await sleep(1000);
        }

        // Fill form fields
        await fillNaukriFields(userProfile);

        // Handle file uploads (resume/documents)
        await handleFileUploads();

        // Extract job info and save
        const jobInfo = extractJobInfo();
        if (jobInfo) {
            await saveApplication(jobInfo);
        }

        showNotification('Auto-fill completed!', 'success');
    } catch (error) {
        console.error('Auto-fill error:', error);
        showNotification('Auto-fill failed. Please fill manually.', 'error');
    }
}

// Fill Naukri form fields
async function fillNaukriFields(userProfile) {
    const fieldMap = {
        // Name fields
        'name': userProfile.name,
        'fullname': userProfile.name,
        'candidateName': userProfile.name,

        // Contact
        'email': userProfile.email,
        'emailId': userProfile.email,
        'phone': userProfile.phone,
        'mobile': userProfile.phone,
        'phoneNumber': userProfile.phone,

        // Location
        'city': userProfile.city,
        'location': userProfile.location,
        'currentLocation': userProfile.location,

        // Professional
        'currentCtc': userProfile.currentCtc,
        'expectedCtc': userProfile.expectedCtc,
        'noticePeriod': userProfile.noticePeriod || '30',
        'experience': userProfile.yearsOfExperience,
        'totalExperience': userProfile.yearsOfExperience,

        // Education
        'qualification': userProfile.qualification,
        'degree': userProfile.degree,
        'college': userProfile.college
    };

    // Fill text inputs
    for (const [fieldName, value] of Object.entries(fieldMap)) {
        if (!value) continue;

        const selectors = [
            `input[name*="${fieldName}" i]`,
            `input[id*="${fieldName}" i]`,
            `input[placeholder*="${fieldName}" i]`,
            `textarea[name*="${fieldName}" i]`,
            `textarea[id*="${fieldName}" i]`
        ];

        for (const selector of selectors) {
            const inputs = document.querySelectorAll(selector);
            inputs.forEach(input => {
                if (input.value === '' || input.value === input.placeholder) {
                    setInputValue(input, value);
                }
            });
        }
    }

    // Handle dropdowns
    await fillDropdowns(userProfile);

    // Handle checkboxes
    handleCheckboxes(userProfile);

    // Fill cover letter if available
    const coverLetterField = document.querySelector('textarea[name*="coverLetter" i], textarea[id*="coverLetter" i]');
    if (coverLetterField) {
        const settings = await new Promise((resolve) => {
            chrome.runtime.sendMessage({ action: 'getSettings' }, resolve);
        });

        if (settings.aiEnabled) {
            const jobInfo = extractJobInfo();
            if (jobInfo) {
                const coverLetter = await generateCoverLetter(jobInfo, userProfile);
                setInputValue(coverLetterField, coverLetter);
            }
        }
    }
}

// Fill dropdown fields
async function fillDropdowns(userProfile) {
    const dropdowns = document.querySelectorAll('select');

    dropdowns.forEach(select => {
        const name = (select.name || select.id || '').toLowerCase();

        // Notice period
        if (name.includes('notice') && userProfile.noticePeriod) {
            selectOption(select, userProfile.noticePeriod);
        }

        // Work authorization
        if (name.includes('authorization') && userProfile.workAuthorization) {
            selectOption(select, userProfile.workAuthorization);
        }

        // Highest qualification
        if (name.includes('qualification') && userProfile.qualification) {
            selectOption(select, userProfile.qualification);
        }
    });
}

// Select option in dropdown
function selectOption(select, value) {
    const options = Array.from(select.options);
    const matchingOption = options.find(option =>
        option.value.toLowerCase().includes(value.toLowerCase()) ||
        option.textContent.toLowerCase().includes(value.toLowerCase())
    );

    if (matchingOption) {
        select.value = matchingOption.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
    }
}

// Handle checkboxes
function handleCheckboxes(userProfile) {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');

    checkboxes.forEach(checkbox => {
        const label = (checkbox.nextSibling?.textContent || checkbox.parentElement?.textContent || '').toLowerCase();

        // Auto-check terms and conditions
        if (label.includes('terms') || label.includes('conditions') || label.includes('agree')) {
            if (!checkbox.checked) {
                checkbox.click();
            }
        }

        // Handle specific preferences
        if (label.includes('willing to relocate') && userProfile.willingToRelocate) {
            checkbox.checked = true;
        }
    });
}

// Handle file uploads
async function handleFileUploads() {
    const fileInputs = document.querySelectorAll('input[type="file"]');

    fileInputs.forEach(input => {
        const label = (input.name || input.id || '').toLowerCase();

        // Check if resume is already uploaded
        const uploadStatus = input.parentElement?.querySelector('.upload-status, .file-name');
        if (uploadStatus && uploadStatus.textContent.trim()) {
            console.log('File already uploaded for:', label);
        } else {
            // Show message to user about manual upload
            const message = document.createElement('div');
            message.textContent = '⚠️ Please upload your resume manually';
            message.style.cssText = 'color: #f59e0b; font-size: 12px; margin-top: 4px;';
            input.parentElement?.appendChild(message);
        }
    });
}

// Set input value with proper event triggering
function setInputValue(input, value) {
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    nativeInputValueSetter.call(input, value);

    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    input.dispatchEvent(new Event('blur', { bubbles: true }));
}

// Extract job information from page
function extractJobInfo() {
    try {
        const jobTitle = document.querySelector('.jd-header-title, .job-title')?.textContent.trim() ||
                        document.querySelector('h1')?.textContent.trim();

        const company = document.querySelector('.jd-header-comp-name, .comp-name')?.textContent.trim() ||
                       document.querySelector('.company-name')?.textContent.trim();

        const location = document.querySelector('.jd-location, .location')?.textContent.trim() ||
                        document.querySelector('.loc')?.textContent.trim();

        const experience = document.querySelector('.jd-header-exp, .exp')?.textContent.trim();

        const salary = document.querySelector('.jd-header-sal, .salary')?.textContent.trim();

        const description = document.querySelector('.jd-desc, .job-description')?.textContent.trim();

        return {
            jobTitle,
            company,
            location,
            experience,
            salary,
            description,
            url: window.location.href,
            platform: 'Naukri'
        };
    } catch (error) {
        console.error('Failed to extract job info:', error);
        return null;
    }
}

// Generate cover letter using AI
async function generateCoverLetter(jobInfo, userProfile) {
    return new Promise((resolve) => {
        chrome.runtime.sendMessage({
            action: 'generateCoverLetter',
            data: { ...jobInfo, userProfile }
        }, (response) => {
            resolve(response.coverLetter);
        });
    });
}

// Save application
async function saveApplication(jobInfo) {
    return new Promise((resolve) => {
        chrome.runtime.sendMessage({
            action: 'saveApplication',
            data: jobInfo
        }, resolve);
    });
}

// Sleep helper
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Show notification on page
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = 'jobapply-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        font-family: system-ui;
        font-size: 14px;
        z-index: 999999;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);
