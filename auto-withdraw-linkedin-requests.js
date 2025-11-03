// run this in the console on the "Sent" invitations page

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function withdrawAllSentInvites() {
  let noNewButtonsTries = 0;
  let totalWithdrawn = 0;

  while (true) {
    // find all visible "Withdraw" buttons in the list (not in the popup)
    let withdrawButtons = [...document.querySelectorAll('button')]
      .filter(b => b.offsetParent !== null && b.innerText.trim() === 'Withdraw');

    if (withdrawButtons.length === 0) {
      // scroll to load more
      window.scrollBy(0, window.innerHeight);
      await sleep(1200);
      noNewButtonsTries++;
      if (noNewButtonsTries > 5) {
        console.log('Done. Total withdrawn:', totalWithdrawn);
        break;
      }
      continue;
    }

    noNewButtonsTries = 0;

    for (const btn of withdrawButtons) {
      btn.click();                    // open the confirm popup
      await sleep(500);

      // find the confirm button inside the popup
      const confirmBtn = [...document.querySelectorAll('button')]
        .find(b => b.offsetParent !== null && b.innerText.trim() === 'Withdraw');

      if (confirmBtn) {
        confirmBtn.click();
        totalWithdrawn++;
        console.log('Withdrawn so far:', totalWithdrawn);
      }

      // small pause so LinkedIn can update the list
      await sleep(1000);
    }

    // after clearing current batch, scroll to get more
    window.scrollBy(0, window.innerHeight);
    await sleep(1200);
  }
}

withdrawAllSentInvites();
