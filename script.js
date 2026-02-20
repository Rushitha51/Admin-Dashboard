const ctxUsers = document.getElementById('usersChart').getContext('2d');
const usersChart = new Chart(ctxUsers, {
    type: 'line',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul'],
        datasets: [{
            label: 'Users',
            data: [120, 200, 300, 500, 600, 800, 1245],
            backgroundColor: 'rgba(16,163,127,0.2)',
            borderColor: '#10a37f',
            borderWidth: 2,
            fill: true,
            tension: 0.3
        }]
    },
    options: { responsive: true, plugins: { legend: { display: false } } }
});
const ctxRevenue = document.getElementById('revenueChart').getContext('2d');
const revenueChart = new Chart(ctxRevenue, {
    type: 'bar',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul'],
        datasets: [{
            label: 'Revenue',
            data: [3000, 4000, 5000, 7000, 8000, 10000, 12450],
            backgroundColor: '#ff7a59'
        }]
    },
    options: { responsive: true, plugins: { legend: { display: false } } }
});
