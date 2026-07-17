function copyToClipboard(elementId) {
    /* Get the text content from the specified element */
    var textToCopy = document.getElementById(elementId).innerText;

    /* Create a temporary textarea element to perform the copy operation */
    var tempTextArea = document.createElement("textarea");
    tempTextArea.value = textToCopy;
    document.body.appendChild(tempTextArea);

    /* Select and copy the text */
    tempTextArea.select();
    document.execCommand("copy");

    /* Remove the temporary textarea element */
    document.body.removeChild(tempTextArea);

    /* Provide visual feedback (optional) */
    alert("Code copied to clipboard!");
}