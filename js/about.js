document.querySelector('.about-content').innerHTML = profileMarkup;
for (const [index, [title]] of awards.entries()) {
  const button = document.createElement('button');
  button.textContent = title;
  if (awardDates[index]) button.append(document.createElement('br'), awardDates[index]);
  document.getElementById('award-list').append(button);
}
