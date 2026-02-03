function calculate() {
  const power = parseFloat(document.getElementById('power').value);
  const distance = parseFloat(document.getElementById('distance').value);

  const costPerKm = 5.5; // mln PLN / km (example)
  const total = power * distance * costPerKm / 100;

  document.getElementById('result').innerText =
    total.toFixed(2) + " mln PLN";

  renderChart(total);
}

function renderChart(value) {
  const ctx = document.getElementById('costChart').getContext('2d');
  if (window.chart) window.chart.destroy();

  window.chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Koszt'],
      datasets: [{
        label: 'mln PLN',
        data: [value]
      }]
    }
  });
}
