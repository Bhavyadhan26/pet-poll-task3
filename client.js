const message = document.querySelector('#message');
for (const button of document.querySelectorAll('button')) {
  button.onclick = async () => {
    try {
      const response = await fetch('/api/vote/' + button.dataset.team, {method:'POST'});
      if (!response.ok) throw Error();
      message.textContent = 'Vote saved for ' + button.dataset.team + '!';
    } catch { message.textContent = 'Could not save your vote. Try again.'; }
  };
}
