// Chart.js 설정 및 차트 생성

let powerChart = null;
let socChart = null;
let energyChart = null;
let performanceChart = null;

// 차트 기본 설정
const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: false
        },
        tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            cornerRadius: 8,
            titleFont: {
                size: 13,
                weight: '600'
            },
            bodyFont: {
                size: 12
            }
        }
    },
    scales: {
        x: {
            grid: {
                display: false
            },
            ticks: {
                font: {
                    size: 11
                },
                color: '#6b7280'
            }
        },
        y: {
            grid: {
                color: '#e5e7eb',
                drawBorder: false
            },
            ticks: {
                font: {
                    size: 11
                },
                color: '#6b7280'
            }
        }
    }
};

// 실시간 전력 추이 차트
function createPowerChart() {
    const ctx = document.getElementById('powerChart');
    if (!ctx) return;
    
    const powerData = window.essData.generatePowerData(24);
    const labels = powerData.map(d => window.essData.formatTime(d.timestamp));
    const chargeData = powerData.map(d => d.charge);
    const dischargeData = powerData.map(d => -d.discharge); // 음수로 표시
    
    if (powerChart) {
        powerChart.destroy();
    }
    
    powerChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: '충전',
                    data: chargeData,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 4
                },
                {
                    label: '방전',
                    data: dischargeData,
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 4
                }
            ]
        },
        options: {
            ...chartDefaults,
            plugins: {
                ...chartDefaults.plugins,
                legend: {
                    display: true,
                    position: 'top',
                    align: 'end',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    ...chartDefaults.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += Math.abs(context.parsed.y).toFixed(2) + ' MW';
                            return label;
                        }
                    }
                }
            },
            scales: {
                ...chartDefaults.scales,
                y: {
                    ...chartDefaults.scales.y,
                    ticks: {
                        ...chartDefaults.scales.y.ticks,
                        callback: function(value) {
                            return Math.abs(value) + ' MW';
                        }
                    }
                }
            }
        }
    });
}

// SoC 변화 차트
function createSoCChart() {
    const ctx = document.getElementById('socChart');
    if (!ctx) return;
    
    const socData = window.essData.generateMultiSiteSoCData(24);
    const labels = socData.site1.map(d => window.essData.formatTime(d.timestamp));
    
    if (socChart) {
        socChart.destroy();
    }
    
    socChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: '서울 A 발전소',
                    data: socData.site1.map(d => d.value),
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 4
                },
                {
                    label: '부산 B 발전소',
                    data: socData.site2.map(d => d.value),
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 4
                },
                {
                    label: '대전 C 발전소',
                    data: socData.site3.map(d => d.value),
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    tension: 0.4,
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 4
                }
            ]
        },
        options: {
            ...chartDefaults,
            plugins: {
                ...chartDefaults.plugins,
                tooltip: {
                    ...chartDefaults.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += context.parsed.y.toFixed(1) + '%';
                            return label;
                        }
                    }
                }
            },
            scales: {
                ...chartDefaults.scales,
                y: {
                    ...chartDefaults.scales.y,
                    min: 0,
                    max: 100,
                    ticks: {
                        ...chartDefaults.scales.y.ticks,
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// 에너지 처리량 차트
function createEnergyChart() {
    const ctx = document.getElementById('energyChart');
    if (!ctx) return;
    
    const powerData = window.essData.generatePowerData(24);
    const labels = powerData.map(d => window.essData.formatTime(d.timestamp));
    const chargeData = powerData.map(d => d.charge);
    const dischargeData = powerData.map(d => d.discharge);
    
    if (energyChart) {
        energyChart.destroy();
    }
    
    energyChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: '충전',
                    data: chargeData,
                    backgroundColor: 'rgba(16, 185, 129, 0.8)',
                    borderColor: '#10b981',
                    borderWidth: 1
                },
                {
                    label: '방전',
                    data: dischargeData,
                    backgroundColor: 'rgba(239, 68, 68, 0.8)',
                    borderColor: '#ef4444',
                    borderWidth: 1
                }
            ]
        },
        options: {
            ...chartDefaults,
            plugins: {
                ...chartDefaults.plugins,
                legend: {
                    display: false
                },
                tooltip: {
                    ...chartDefaults.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += context.parsed.y.toFixed(2) + ' MWh';
                            return label;
                        }
                    }
                }
            },
            scales: {
                ...chartDefaults.scales,
                y: {
                    ...chartDefaults.scales.y,
                    stacked: false,
                    ticks: {
                        ...chartDefaults.scales.y.ticks,
                        callback: function(value) {
                            return value + ' MWh';
                        }
                    }
                },
                x: {
                    ...chartDefaults.scales.x,
                    stacked: false
                }
            }
        }
    });
}

// 성능 분석 차트
function createPerformanceChart() {
    const ctx = document.getElementById('performanceChart');
    if (!ctx) return;
    
    const performanceData = window.essData.generatePerformanceData();
    const labels = performanceData.map(d => d.site);
    const efficiencyData = performanceData.map(d => d.efficiency);
    const availabilityData = performanceData.map(d => d.availability);
    
    if (performanceChart) {
        performanceChart.destroy();
    }
    
    performanceChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: '효율 (%)',
                    data: efficiencyData,
                    backgroundColor: 'rgba(59, 130, 246, 0.8)',
                    borderColor: '#3b82f6',
                    borderWidth: 1,
                    yAxisID: 'y'
                },
                {
                    label: '가용률 (%)',
                    data: availabilityData,
                    backgroundColor: 'rgba(16, 185, 129, 0.8)',
                    borderColor: '#10b981',
                    borderWidth: 1,
                    yAxisID: 'y'
                }
            ]
        },
        options: {
            ...chartDefaults,
            plugins: {
                ...chartDefaults.plugins,
                legend: {
                    display: true,
                    position: 'top',
                    align: 'end',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    ...chartDefaults.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += context.parsed.y.toFixed(1) + '%';
                            return label;
                        }
                    }
                }
            },
            scales: {
                ...chartDefaults.scales,
                y: {
                    ...chartDefaults.scales.y,
                    min: 0,
                    max: 100,
                    ticks: {
                        ...chartDefaults.scales.y.ticks,
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// 차트 초기화
function initializeCharts() {
    createPowerChart();
    createSoCChart();
    createEnergyChart();
    createPerformanceChart();
}

// 차트 업데이트
function updateCharts() {
    createPowerChart();
    createSoCChart();
    createEnergyChart();
}

// 차트 간격 변경 핸들러
function handleChartIntervalChange(interval) {
    let hours = 24;
    
    switch(interval) {
        case '5m':
            hours = 1;
            break;
        case '1h':
            hours = 24;
            break;
        case '1d':
            hours = 168; // 7일
            break;
    }
    
    // 차트 재생성 (새로운 시간 간격으로)
    updateCharts();
}

// 내보내기
window.essCharts = {
    initializeCharts,
    updateCharts,
    handleChartIntervalChange,
    createPowerChart,
    createSoCChart,
    createEnergyChart,
    createPerformanceChart
};
