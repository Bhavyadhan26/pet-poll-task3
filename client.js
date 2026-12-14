const message = document.querySelector('#message');
for (const button of document.querySelectorAll('button')) {
  button.onclick = async () => {
    try {
      const response = await fetch('/api/vote/' + button.dataset.team, {method:'POST'});
      if (!response.ok) throw Error();
      message.textContent = 'Vote saved for ' + button.dataset.team + '!';
      refreshResults();
    } catch { message.textContent = 'Could not save your vote. Try again.'; }
  };
}

async function refreshResults() {
  const output = document.querySelector('#total');
  try {
    const response = await fetch('/api/results');
    if (!response.ok) throw Error();
    const {cats, dogs} = await response.json();
    const total = cats + dogs;
    document.querySelector('#cats').textContent = 'Cats / ' + cats;
    document.querySelector('#dogs').textContent = 'Dogs / ' + dogs;
    document.querySelector('#bar').style.setProperty('--split', (total ? cats * 100 / total : 50) + '%');
    output.textContent = total + (total === 1 ? ' vote' : ' votes') + ' in total';
  } catch { output.textContent = 'Results unavailable. Retrying shortly.'; }
}
refreshResults();
setInterval(refreshResults, 5000);
