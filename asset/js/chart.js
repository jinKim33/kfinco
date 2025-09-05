document.addEventListener('DOMContentLoaded', function () {
  const el = document.getElementById('chart');
  const data = {
    categories: ['2020', '2021', '2022', '2023', '2024'],
    series: [
      {
        name: '교육실적',
        data: [3100, 3819, 3696, 10530, 11337],
      },
    ],
  };

  const options = {
    series: {
      dataLabels: { visible: true }, // 막대 위 값 표시
      barWidth: 5, // 막대 두께
      colors: ['#0066FF'], // 막대 색상 (파란색)
    },
    legend: { align: 'top' },
  };

  const el2 = document.getElementById('chart');
  const data2 = {
    categories: ['2020', '2021', '2022', '2023', '2024'],
    series: [
      {
        name: '교육실적',
        data: [3100, 3819, 3696, 10530, 11337],
      },
    ],
  };

  const options2 = {
    series: {
      dataLabels: { visible: true }, // 막대 위 값 표시
      barWidth: 5, // 막대 두께
      colors: ['#0066FF'], // 막대 색상 (파란색)
    },
    legend: { align: 'top' },
  };

  toastui.Chart.columnChart({ el: el, data: data, options: options });
  toastui.Chart.columnChart({ el: el2, data: data2, options: options2 });
});
