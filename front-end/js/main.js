// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('External JavaScript loaded!');
    
    function init() {
        const generateButton = document.querySelector('.button button');
        const fileInput = document.getElementById('fileInput');
        const textarea = document.querySelector('.summary textarea');

        if (generateButton && fileInput && textarea) {
            generateButton.addEventListener('click', async function() {
                // Show the summary div
                const summaryDiv = document.querySelector('.summary');
                if (summaryDiv) {
                    summaryDiv.classList.add('show');
                }

                if (!fileInput.files || fileInput.files.length === 0) {
                    alert('Please select a PDF file first!');
                    return;
                }
                const file = fileInput.files[0];
                const formData = new FormData();
                formData.append('pdf', file);

                textarea.value = "Processing...";

                try {
                    const response = await fetch('/upload', {
                        method: 'POST',
                        body: formData
                    });
                    if (!response.ok) {
                        textarea.value = "Error: " + response.statusText;
                        return;
                    }
                    const data = await response.json();
                    // Group and label fields for a more readable summary
                    let output = '';
                    output += 'Opiskelijan tiedot:\n';
                    output += `Etunimi: ${data['Etunimi'] || ''}\n`;
                    output += `Sukunimi: ${data['Sukunimi'] || ''}\n`;
                    output += `Henkilötunnus: ${data['Henkilötunnus'] || ''}\n\n`;

                    output += 'Yhteyshenkilö:\n';
                    output += `${data['Hoitavan tahon yhteyshenkilö nimi ja ammatti yhteystiedot puhelinnumero puhelinaika ja sähköpostiosoite'] || ''}\n\n`;

                    output += `Koulu: ${data['Koulu  luokka  ryhmä'] || ''}\n\n`;

                    output += 'Lääkäri / psykologi:\n';
                    output += `Allekirjoitus ja nimenselvennys: ${data['Lääkäri / psykolgi - allekirjoitus ja nimenselvennys'] || ''}\n\n`;

                    output += `Paikka ja päivämäärä: ${data['Paikka ja päivämäärä'] || ''}\n\n`;

                    output += `Selvityksen johtopäätös: ${data['Selvityksen keskeinen johtopäätösperuste'] || ''}\n\n`;

                    output += 'Aikaväli:\n';
                    output += `alkupäivä: ${data['alkupäivä'] || ''}\n`;
                    output += `loppupäivä: ${data['loppupäivä'] || ''}\n`;

                    textarea.value = output;
                } catch (err) {
                    textarea.value = "Error: " + err;
                }
            });
        }

        // Add file input change handler
        if (fileInput) {
            fileInput.addEventListener('change', function(ev) {
                const files = ev.target.files;
                if (files.length > 0) {
                    const file = files[0];
                    if (file.type === 'application/pdf') {
                        console.log(`Selected file: ${file.name}`);
                        updateDropZoneText(file.name);
                    } else {
                        alert('Please select a PDF file');
                        fileInput.value = ''; // Clear the input
                    }
                }
            });
        }
    }
    
    init();
});

function updateDropZoneText(fileName) {
    const dropZone = document.getElementById('drop-zone');
    const textElement = dropZone.querySelector('i');
    if (textElement) {
        textElement.textContent = fileName;
    }
}

function dragEnterHandler(ev) {
    ev.preventDefault();
    ev.stopPropagation();
}

function dragLeaveHandler(ev) {
    ev.preventDefault();
    ev.stopPropagation();
}

function dragOverHandler(ev) {
    ev.preventDefault();
    ev.stopPropagation();
    ev.dataTransfer.dropEffect = 'copy';
}

function dropHandler(ev) {
    ev.preventDefault();
    ev.stopPropagation();

    if (ev.dataTransfer.items) {
        // Use DataTransferItemList interface to access the file(s)
        [...ev.dataTransfer.items].forEach((item, i) => {
            // If dropped items aren't files, reject them
            if (item.kind === 'file') {
                const file = item.getAsFile();
                if (file.type === 'application/pdf') {
                    console.log(`File ${i}: ${file.name}`);
                    updateDropZoneText(file.name);
                } else {
                    alert('Please drop a PDF file');
                }
            }
        });
    } else {
        // Use DataTransfer interface to access the file(s)
        [...ev.dataTransfer.files].forEach((file, i) => {
            if (file.type === 'application/pdf') {
                console.log(`File ${i}: ${file.name}`);
                updateDropZoneText(file.name);
            } else {
                alert('Please drop a PDF file');
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded!');
});