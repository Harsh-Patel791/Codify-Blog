document.getElementById('copy-button').addEventListener('click', function() {
    var code = document.getElementById('code-block').innerText;
    navigator.clipboard.writeText(code).then(function() {
      alert('Code copied to clipboard!');
    }, function(err) {
      console.error('Could not copy text: ', err);
    });
  });
  