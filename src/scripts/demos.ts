const element = (id: string) => document.getElementById(id)!;
const button = (id: string) => element(id) as HTMLButtonElement;
const demoButtons = document.querySelectorAll<HTMLButtonElement>('[data-demo]');
function selectDemo() {
  const active = location.hash === '#import' ? 'import' : 'review';
  for (const tab of demoButtons) {
    const selected = tab.dataset.demo === active;
    tab.setAttribute('aria-pressed', String(selected));
    element(tab.dataset.demo!).hidden = !selected;
  }
}
demoButtons.forEach(tab => tab.onclick = () => {
  history.pushState(null, '', '#' + tab.dataset.demo);
  selectDemo();
});
window.addEventListener('popstate', selectDemo);
selectDemo();

const guides = Array.from(document.querySelectorAll<HTMLElement>('[data-guide]'));
const names = guides.map(row => row.querySelector('h4')!.textContent!);
const edits = ['Update the map legend', 'Use the new cover layout'];
const approvals: number[][] = [];
const views = document.querySelectorAll<HTMLButtonElement>('[data-view]');
let grouped = false;
let failed = false;
function renderQueue(message = '') {
  const done = approvals.flat();
  const pending = guides.map((_, i) => i).filter(i => !done.includes(i));
  views.forEach(view => view.setAttribute('aria-pressed', String((view.dataset.view === 'decision') === grouped)));
  element('progress').textContent = done.length + ' of ' + guides.length + ' approved';
  button('undo').disabled = !done.length || failed;
  button('failure').textContent = failed ? 'Retry load' : 'Simulate failed load';
  // The second group is unavailable during an outage. Never approve hidden items.
  const visible = pending.filter(i => !failed || i < 2);
  guides.forEach((row, i) => {
    const members = grouped ? visible.filter(id => Math.floor(id / 2) === Math.floor(i / 2)) : [i];
    row.hidden = !visible.includes(i) || members[0] !== i;
    if (row.hidden) return;
    const edit = edits[Math.floor(i / 2)];
    row.querySelector('h4')!.textContent = grouped ? edit : names[i];
    row.querySelector('p')!.textContent = grouped ? members.map(id => names[id]).join(' · ') : edit;
    const accept = row.querySelector('button')!;
    accept.textContent = members.length > 1 ? 'Approve both' : 'Approve';
    accept.setAttribute('aria-label', accept.textContent + ' — ' + members.map(id => names[id]).join(', '));
    accept.onclick = () => {
      approvals.push(members);
      renderQueue('Approved ' + members.map(id => names[id]).join(' and ') + '.');
      (document.querySelector<HTMLButtonElement>('article:not([hidden]) button') || button(failed ? 'failure' : 'undo')).focus({preventScroll: true});
    };
  });
  element('review-status').textContent = failed
    ? 'Cover reviews could not load. Your progress is saved in this tab. Retry to see the full queue.'
    : !pending.length ? 'All guides approved. Reset to compare the other layout.' : message;
  element('review-status').classList.toggle('warning', failed);
}
views.forEach(view => view.onclick = () => {
  grouped = view.dataset.view === 'decision';
  renderQueue();
});
button('reset').onclick = () => {
  approvals.length = 0;
  failed = false;
  renderQueue('All four guides are ready for review.');
};
button('undo').onclick = () => {
  approvals.pop();
  renderQueue('Last approval undone.');
};
button('failure').onclick = () => {
  failed = !failed;
  renderQueue('All reviews loaded.');
};
renderQueue();

const original = [3.1, 5.4, null, 8.6];
const incoming = [3.8, 5.4, 1.9, 9.2];
let current = [...original];
let applied = false;
function renderImport() {
  let changed = 0;
  const conflict = current[0] !== original[0] && current[0] !== incoming[0];
  const distance = (n: number | null) => n === null ? '—' : n + ' km';
  document.querySelectorAll<HTMLTableRowElement>('#import tbody tr').forEach((row, i) => {
    const same = original[i] === incoming[i];
    const skip = i === 0 && conflict;
    const add = original[i] === null;
    if (applied && !same && !skip) {
      current[i] = incoming[i];
      changed++;
    }
    row.cells[1].textContent = distance(current[i]);
    row.cells[2].textContent = distance(incoming[i]);
    row.cells[3].textContent = skip ? (applied ? 'Protected' : 'Conflict')
      : same ? 'Duplicate' : add ? (applied ? 'Added' : 'New') : (applied ? 'Updated' : 'Update');
    row.cells[3].classList.toggle('warning', skip);
  });
  element('import-status').textContent = applied
    ? changed + ' routes saved. Duplicate skipped.' + (conflict ? ' Newer edit preserved.' : '')
    : conflict ? 'North ridge changed since preview. The import will keep the newer distance.'
      : 'Two updates and one new route. The duplicate will be skipped.';
  button('edit').disabled = conflict || applied;
  button('apply').disabled = applied;
}
button('edit').onclick = () => {
  current[0] = 4.2;
  renderImport();
};
button('apply').onclick = () => {
  applied = true;
  renderImport();
};
button('restart').onclick = () => {
  current = [...original];
  applied = false;
  renderImport();
};
renderImport();
