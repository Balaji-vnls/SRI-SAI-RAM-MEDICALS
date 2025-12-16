// Location page specific JavaScript

// Copy text to clipboard
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification(`Copied: ${text}`, 'success');
        }).catch(() => {
            fallbackCopyTextToClipboard(text);
        });
    } else {
        fallbackCopyTextToClipboard(text);
    }
}

function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showNotification(`Copied: ${text}`, 'success');
    } catch (err) {
        showNotification('Failed to copy. Please copy manually.', 'error');
    }
    
    document.body.removeChild(textArea);
}

// Copy full GPS coordinates
function copyFullCoordinates() {
    const coordinates = "12°52'40.5\"N 78°11'58.3\"E (12.8779167, 78.1995278)";
    copyToClipboard(coordinates);
}

// Share location
function shareLocation() {
    const locationData = {
        title: 'SRI SAI RAM MEDICALS Location',
        text: 'Visit SRI SAI RAM MEDICALS at OPP GOVT HOSPITAL, RAILWAY STN ROAD, KAMASAMUDRAM PIN-563129',
        url: 'https://www.google.com/maps?q=12.8779167,78.1995278'
    };

    if (navigator.share) {
        navigator.share(locationData).then(() => {
            showNotification('Location shared successfully!', 'success');
        }).catch((error) => {
            console.log('Error sharing:', error);
            fallbackShare();
        });
    } else {
        fallbackShare();
    }
}

function fallbackShare() {
    const url = 'https://www.google.com/maps?q=12.8779167,78.1995278';
    copyToClipboard(url);
    showNotification('Location URL copied to clipboard!', 'info');
}

// Add click handlers for coordinate values
document.addEventListener('DOMContentLoaded', function() {
    // Make coordinate values clickable
    const coordValues = document.querySelectorAll('.coord-value');
    coordValues.forEach(element => {
        element.style.cursor = 'pointer';
        element.title = 'Click to copy';
        element.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#e8f4fd';
            this.style.padding = '2px 4px';
            this.style.borderRadius = '3px';
        });
        element.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'transparent';
            this.style.padding = '0';
        });
    });
});