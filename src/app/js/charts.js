// ===== CONFIGURAÇÃO DE GRÁFICOS =====

let temperatureChart = null;
let emissionsChart = null;

// Inicializar gráficos quando o DOM estiver pronto
function initializeCharts() {
    createTemperatureChart();
    createEmissionsChart();
}

// Gráfico de Tendência de Temperatura
function createTemperatureChart() {
    const ctx = document.getElementById('temperatureChart');
    
    if (ctx) {
        // Destruir gráfico anterior se existir
        if (temperatureChart) {
            temperatureChart.destroy();
        }

        temperatureChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
                datasets: [
                    {
                        label: 'Temperatura Média (°C)',
                        data: [12.5, 13.2, 14.8, 16.5, 18.3, 20.1, 21.5, 21.2, 19.8, 17.5, 15.3, 13.1],
                        borderColor: '#ff6b6b',
                        backgroundColor: 'rgba(255, 107, 107, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 5,
                        pointBackgroundColor: '#ff6b6b',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointHoverRadius: 7
                    },
                    {
                        label: 'Anomalia de Temperatura (°C)',
                        data: [0.2, 0.3, 0.5, 0.7, 0.8, 0.9, 1.0, 0.9, 0.8, 0.6, 0.4, 0.3],
                        borderColor: '#ff9f43',
                        backgroundColor: 'rgba(255, 159, 67, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        borderDash: [5, 5],
                        pointRadius: 4,
                        pointBackgroundColor: '#ff9f43',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            boxWidth: 12,
                            usePointStyle: true,
                            padding: 15,
                            font: {
                                size: 12,
                                weight: 'bold'
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        cornerRadius: 4,
                        titleFont: {
                            size: 13,
                            weight: 'bold'
                        },
                        bodyFont: {
                            size: 12
                        },
                        displayColors: true
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Temperatura (°C)',
                            font: {
                                weight: 'bold',
                                size: 12
                            }
                        },
                        min: 10,
                        max: 25
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Anomalia (°C)',
                            font: {
                                weight: 'bold',
                                size: 12
                            }
                        },
                        grid: {
                            drawOnChartArea: false,
                        },
                        min: 0,
                        max: 1.5
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: {
                                size: 11
                            }
                        }
                    }
                }
            }
        });
    }
}

// Gráfico de Emissões de CO₂ por Região
function createEmissionsChart() {
    const ctx = document.getElementById('emissionsChart');
    
    if (ctx) {
        // Destruir gráfico anterior se existir
        if (emissionsChart) {
            emissionsChart.destroy();
        }

        emissionsChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Américas', 'Europa', 'Ásia', 'África', 'Oceania', 'Ártico'],
                datasets: [
                    {
                        label: 'CO₂ 2022 (Gt)',
                        data: [5.2, 3.8, 12.1, 1.2, 0.4, 0.1],
                        backgroundColor: [
                            'rgba(255, 107, 107, 0.8)',
                            'rgba(255, 159, 67, 0.8)',
                            'rgba(255, 193, 7, 0.8)',
                            'rgba(76, 175, 80, 0.8)',
                            'rgba(33, 150, 243, 0.8)',
                            'rgba(156, 39, 176, 0.8)'
                        ],
                        borderColor: [
                            '#ff6b6b',
                            '#ff9f43',
                            '#ffc107',
                            '#4caf50',
                            '#2196f3',
                            '#9c27b0'
                        ],
                        borderWidth: 2,
                        borderRadius: 5,
                        hoverBackgroundColor: [
                            'rgba(255, 107, 107, 1)',
                            'rgba(255, 159, 67, 1)',
                            'rgba(255, 193, 7, 1)',
                            'rgba(76, 175, 80, 1)',
                            'rgba(33, 150, 243, 1)',
                            'rgba(156, 39, 176, 1)'
                        ]
                    },
                    {
                        label: 'CO₂ 2023 (Gt)',
                        data: [5.4, 3.9, 12.5, 1.3, 0.42, 0.12],
                        backgroundColor: [
                            'rgba(255, 107, 107, 0.5)',
                            'rgba(255, 159, 67, 0.5)',
                            'rgba(255, 193, 7, 0.5)',
                            'rgba(76, 175, 80, 0.5)',
                            'rgba(33, 150, 243, 0.5)',
                            'rgba(156, 39, 176, 0.5)'
                        ],
                        borderColor: [
                            '#ff6b6b',
                            '#ff9f43',
                            '#ffc107',
                            '#4caf50',
                            '#2196f3',
                            '#9c27b0'
                        ],
                        borderWidth: 2,
                        borderRadius: 5,
                        hoverBackgroundColor: [
                            'rgba(255, 107, 107, 1)',
                            'rgba(255, 159, 67, 1)',
                            'rgba(255, 193, 7, 1)',
                            'rgba(76, 175, 80, 1)',
                            'rgba(33, 150, 243, 1)',
                            'rgba(156, 39, 176, 1)'
                        ]
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                indexAxis: 'x',
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            boxWidth: 12,
                            usePointStyle: true,
                            padding: 15,
                            font: {
                                size: 12,
                                weight: 'bold'
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        cornerRadius: 4,
                        titleFont: {
                            size: 13,
                            weight: 'bold'
                        },
                        bodyFont: {
                            size: 12
                        },
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + context.parsed.y.toFixed(2) + ' Gt';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 14,
                        ticks: {
                            stepSize: 2,
                            font: {
                                size: 11
                            }
                        },
                        title: {
                            display: true,
                            text: 'Emissões (Gigatoneladas)',
                            font: {
                                weight: 'bold',
                                size: 12
                            }
                        }
                    },
                    x: {
                        ticks: {
                            font: {
                                size: 11
                            }
                        }
                    }
                }
            }
        });
    }
}

// Atualizar gráficos quando a região mudar
const regionSelect = document.getElementById('region-select');
if (regionSelect) {
    regionSelect.addEventListener('change', function() {
        // Você pode adicionar lógica para atualizar dados dos gráficos baseado na região selecionada
        console.log('Região selecionada:', this.value);
    });
}
