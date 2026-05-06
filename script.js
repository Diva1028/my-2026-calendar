const container = document.getElementById('calendar-container');
const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
const dayLabels = ["S", "M", "T", "W", "T", "F", "S"];
const year = 2026;

function generateCalendar() {
  monthNames.forEach((name, monthIndex) => {
    const monthDiv = document.createElement('div');
    monthDiv.className = 'month';
    
    // Only display the Month Name here
    monthDiv.innerHTML = `<h3>${name}</h3>`;

    const daysGrid = document.createElement('div');
    daysGrid.className = 'days-grid';

    // 1. Headers (S M T W T F S)
    dayLabels.forEach(label => {
      const labelDiv = document.createElement('div');
      labelDiv.className = 'day-name';
      labelDiv.textContent = label;
      daysGrid.appendChild(labelDiv);
    });

    // 2. Logic for 2026 alignment
    const firstDay = new Date(year, monthIndex, 1).getDay();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    // 3. Spacers
    for (let i = 0; i < firstDay; i++) {
      const spacer = document.createElement('div');
      spacer.className = 'day empty';
      daysGrid.appendChild(spacer);
    }

    // 4. Dates
    for (let d = 1; d <= daysInMonth; d++) {
      const dayDiv = document.createElement('div');
      dayDiv.className = 'day';
      dayDiv.textContent = d;
      daysGrid.appendChild(dayDiv);
    }

    monthDiv.appendChild(daysGrid);
    container.appendChild(monthDiv);
  });
}

// Global Toggle Listener
container.addEventListener('click', (e) => {
  if (e.target.classList.contains('day') && !e.target.classList.contains('empty')) {
    e.target.classList.toggle('active');
  }
});

generateCalendar();