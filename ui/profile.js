// Profile page script

document.addEventListener('DOMContentLoaded', () => {
    loadProfile();
    setupBackButton();
    document.getElementById('profileForm').addEventListener('submit', saveProfile);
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

// Load existing profile data
async function loadProfile() {
    const data = await chrome.storage.local.get(['userProfile']);
    const profile = data.userProfile || {};

    // Populate form fields
    const fields = [
        'name', 'email', 'phone', 'location', 'yearsOfExperience',
        'noticePeriod', 'currentCtc', 'expectedCtc', 'skills',
        'qualification', 'college', 'workAuthorization',
        'requiresSponsorship', 'willingToRelocate', 'linkedinUrl', 'portfolio'
    ];

    fields.forEach(field => {
        const element = document.getElementById(field);
        if (element && profile[field]) {
            element.value = profile[field];
        }
    });
}

// Save profile
async function saveProfile(e) {
    e.preventDefault();

    const profile = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        location: document.getElementById('location').value,
        yearsOfExperience: document.getElementById('yearsOfExperience').value,
        noticePeriod: document.getElementById('noticePeriod').value,
        currentCtc: document.getElementById('currentCtc').value,
        expectedCtc: document.getElementById('expectedCtc').value,
        skills: document.getElementById('skills').value,
        qualification: document.getElementById('qualification').value,
        college: document.getElementById('college').value,
        workAuthorization: document.getElementById('workAuthorization').value,
        requiresSponsorship: document.getElementById('requiresSponsorship').value,
        willingToRelocate: document.getElementById('willingToRelocate').value === 'true',
        linkedinUrl: document.getElementById('linkedinUrl').value,
        portfolio: document.getElementById('portfolio').value
    };

    await chrome.storage.local.set({ userProfile: profile });

    // Show success message
    const successMessage = document.getElementById('successMessage');
    successMessage.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 3000);
}
