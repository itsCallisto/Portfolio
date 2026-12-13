document.querySelector('.about-content').innerHTML = profileMarkup;
document.querySelector('#trophies h1').textContent=trophyHeading;
if(!awards.length)document.getElementById('award-info').textContent='No achievements on display yet.';
for (const [index, [title]] of awards.entries()) {
  const button = document.createElement('button');
  button.textContent = title;
  if (awardDates[index]) button.append(document.createElement('br'), awardDates[index]);
  document.getElementById('award-list').append(button);
}
