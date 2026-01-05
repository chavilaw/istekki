// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('External JavaScript loaded!');
    
    function init() {
        const generateButton = document.getElementById('generateButton');
        const fileInput = document.getElementById('fileInput');
        const textarea = document.querySelector('.summary textarea');

        if (generateButton && fileInput && textarea) {
            generateButton.addEventListener('click', async function() {
                // Show the summary div
                const summaryDiv = document.querySelector('.summary');
                if (summaryDiv) {
                    summaryDiv.classList.remove('hidden');
                    summaryDiv.classList.add('flex');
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
                    
                    // Extract relevant fields
                    const surname = data['Sukunimi'] || '';
                    const firstname = data['Etunimi'] || '';
                    const periodStart = data['alkupäivä'] || '';
                    const periodEnd = data['loppupäivä'] || '';
                    const contactRaw = data['Hoitavan tahon yhteyshenkilö nimi ja ammatti yhteystiedot puhelinnumero puhelinaika ja sähköpostiosoite'] || '';
                    
                    // Parse contact: expected format "Name, Title, ..."
                    const parts = contactRaw.split(',');
                    const contactName = parts[0]?.trim() || '';
                    const contactTitle = parts[1]?.trim() || '';

                    // Construct sentences in the desired format
                    let output = '';
                    output += `${contactTitle} ${contactName} on selvittänyt opiskelija/oppilas ${firstname} ${surname} tuen tarpeen erityisin opetusjärjestelyin ${periodStart}.\n\n`;
                    output += `${contactName} kirjaa, että on vahvistanut lääkärin/psykologin selvitykset / tutkimukset terveydentilasta on tehty tuen järjestämiseksi erityisin opetusjärjestelyin.\n\n`;
                    output += `Selvitys on voimassa ${periodStart} - ${periodEnd} välisenä aikana.`;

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

    let file = null;
    if (ev.dataTransfer.items) {
        // Use DataTransferItemList interface to access the file(s)
        for (const item of ev.dataTransfer.items) {
            if (item.kind === 'file') {
                const f = item.getAsFile();
                if (f.type === 'application/pdf') {
                    file = f;
                    break;
                }
            }
        }
    } else {
        // Use DataTransfer interface to access the file(s)
        for (const f of ev.dataTransfer.files) {
            if (f.type === 'application/pdf') {
                file = f;
                break;
            }
        }
    }
    if (file) {
        updateDropZoneText(file.name);
        // Set the file to the file input so the rest of the logic works
        const fileInput = document.getElementById('fileInput');
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        fileInput.files = dataTransfer.files;
    } else {
        alert('Please drop a PDF file');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded!');
});