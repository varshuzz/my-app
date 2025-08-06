let habits = JSON.parse(localStorage.getItem('ecoHabits')) || [];
let totalPoints = parseInt(localStorage.getItem('totalPoints')) || 0;

function updateUI() {
  const list = document.getElementById('habitList');
  list.innerHTML = '';
  habits.forEach((habit, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${habit.name} <span>(${habit.points} pts)</span>
      <button onclick="completeHabit(${index})">Complete</button>
    `;
    list.appendChild(li);
  });

  document.getElementById('totalPoints').textContent = totalPoints;
}

function addHabit() {
  const input = document.getElementById('habitInput');
  const name = input.value.trim();
  if (name === '') return;

  const newHabit = {
    name,
    points: 10
  };

  habits.push(newHabit);
  localStorage.setItem('ecoHabits', JSON.stringify(habits));
  input.value = '';
  updateUI();
}

function completeHabit(index) {
  totalPoints += habits[index].points;
  localStorage.setItem('totalPoints', totalPoints);
  alert(`You earned ${habits[index].points} eco-points! 🌍`);
  updateUI();
}

updateUI();
