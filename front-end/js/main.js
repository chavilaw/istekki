// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Your JavaScript code here
    console.log('External JavaScript loaded!');
    
    // Example function
    function init() {
        // Initialize your application here
    }
    
    // Call init function
    init();
}); 


document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded!');
});

function dropHandler(ev) {
console.log("File(s) dropped");

// Prevent default behavior (Prevent file from being opened)
ev.preventDefault();

if (ev.dataTransfer.items) {
    // Use DataTransferItemList interface to access the file(s)
    [...ev.dataTransfer.items].forEach((item, i) => {
        // If dropped items aren't files, reject them
        if (item.kind === "file") {
            const file = item.getAsFile();
            console.log(`… file[${i}].name = ${file.name}`);
    }
});
} else {
     // Use DataTransfer interface to access the file(s)
    [...ev.dataTransfer.files].forEach((file, i) => {
        console.log(`… file[${i}].name = ${file.name}`);
    });
    }
}

function dragOverHandler(ev) {
    ev.preventDefault();
    ev.dataTransfer.dropEffect = "copy";
}