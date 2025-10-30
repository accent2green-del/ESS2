// 샘플 데이터 생성 및 관리

// 사이트 데이터
const sitesData = [
    {
        id: 'site1',
        name: '서울 A 발전소',
        location: '서울특별시 강남구',
        status: 'online',
        capacity: '50 MWh',
        soc: 78,
        power: 12.5,
        efficiency: 92.3,
        availability: 98.5,
        lastUpdate: new Date()
    },
    {
        id: 'site2',
        name: '부산 B 발전소',
        location: '부산광역시 해운대구',
        status: 'online',
        capacity: '40 MWh',
        soc: 65,
        power: 8.7,
        efficiency: 90.1,
        availability: 96.2,
        lastUpdate: new Date()
    },
    {
        id: 'site3',
        name: '대전 C 발전소',
        location: '대전광역시 유성구',
        status: 'maintenance',
        capacity: '35 MWh',
        soc: 45,
        power: 5.2,
        efficiency: 88.7,
        availability: 85.3,
        lastUpdate: new Date()
    },
    {
        id: 'site4',
        name: '광주 D 발전소',
        location: '광주광역시 서구',
        status: 'online',
        capacity: '45 MWh',
        soc: 82,
        power: 10.3,
        efficiency: 91.5,
        availability: 97.8,
        lastUpdate: new Date()
    }
];

// 알람 데이터
const alarmsData = [
    {
        id: 'alarm1',
        severity: 'critical',
        site: '서울 A 발전소',
        message: 'SoC 임계값 초과 (85%)',
        timestamp: new Date(Date.now() - 1000 * 60 * 15),
        status: 'active',
        acknowledged: false
    },
    {
        id: 'alarm2',
        severity: 'warning',
        site: '대전 C 발전소',
        message: '효율 저하 감지 (88.7%)',
        timestamp: new Date(Date.now() - 1000 * 60 * 45),
        status: 'active',
        acknowledged: false
    },
    {
        id: 'alarm3',
        severity: 'info',
        site: '부산 B 발전소',
        message: '정기 점검 시작',
        timestamp: new Date(Date.now() - 1000 * 60 * 120),
        status: 'resolved',
        acknowledged: true
    },
    {
        id: 'alarm4',
        severity: 'critical',
        site: '광주 D 발전소',
        message: '통신 연결 실패',
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
        status: 'active',
        acknowledged: false
    },
    {
        id: 'alarm5',
        severity: 'warning',
        site: '서울 A 발전소',
        message: '온도 상승 감지',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        status: 'active',
        acknowledged: true
    }
];

// 알림 데이터
const notificationsData = [
    {
        id: 'notif1',
        title: '시스템 업데이트',
        message: '새로운 기능이 추가되었습니다.',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        read: false
    },
    {
        id: 'notif2',
        title: '정기 점검 예정',
        message: '내일 오전 2시 시스템 점검이 예정되어 있습니다.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        read: false
    },
    {
        id: 'notif3',
        title: '리포트 생성 완료',
        message: '월간 성능 리포트가 생성되었습니다.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
        read: true
    }
];

// 리포트 데이터
const reportsData = [
    {
        id: 'report1',
        name: '일일 성능 리포트',
        type: 'daily',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24),
        site: '전체 사이트'
    },
    {
        id: 'report2',
        name: '주간 분석 리포트',
        type: 'weekly',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
        site: '서울 A 발전소'
    },
    {
        id: 'report3',
        name: '월간 종합 리포트',
        type: 'monthly',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
        site: '전체 사이트'
    }
];

// 시계열 데이터 생성 함수
function generateTimeSeriesData(hours = 24, baseValue = 50, variance = 20) {
    const data = [];
    const now = new Date();
    
    for (let i = hours; i >= 0; i--) {
        const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
        const value = baseValue + (Math.random() - 0.5) * variance;
        data.push({
            timestamp,
            value: Math.max(0, Math.min(100, value))
        });
    }
    
    return data;
}

// 전력 데이터 생성
function generatePowerData(hours = 24) {
    const data = [];
    const now = new Date();
    
    for (let i = hours; i >= 0; i--) {
        const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
        const hour = timestamp.getHours();
        
        // 시간대별 전력 패턴 시뮬레이션
        let basePower = 5;
        if (hour >= 9 && hour <= 18) {
            basePower = 15; // 낮 시간대
        } else if (hour >= 19 && hour <= 22) {
            basePower = 20; // 피크 시간대
        }
        
        const power = basePower + (Math.random() - 0.5) * 5;
        data.push({
            timestamp,
            charge: Math.max(0, power + (Math.random() - 0.5) * 3),
            discharge: Math.max(0, power + (Math.random() - 0.5) * 3)
        });
    }
    
    return data;
}

// SoC 데이터 생성 (여러 사이트)
function generateMultiSiteSoCData(hours = 24) {
    return {
        site1: generateTimeSeriesData(hours, 75, 10),
        site2: generateTimeSeriesData(hours, 65, 15),
        site3: generateTimeSeriesData(hours, 45, 12)
    };
}

// 성능 데이터 생성
function generatePerformanceData() {
    return sitesData.map(site => ({
        site: site.name,
        efficiency: site.efficiency,
        availability: site.availability,
        energy: (parseFloat(site.capacity) * site.soc / 100).toFixed(1) + ' MWh',
        status: site.status
    }));
}

// 날짜 포맷팅 함수
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// 시간 포맷팅 함수
function formatTime(date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
}

// 상대 시간 포맷팅 함수
function formatRelativeTime(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffMins < 1) return '방금 전';
    if (diffMins < 60) return `${diffMins}분 전`;
    if (diffHours < 24) return `${diffHours}시간 전`;
    if (diffDays < 7) return `${diffDays}일 전`;
    return formatDate(date);
}

// KPI 계산 함수
function calculateKPIs() {
    const avgSoC = sitesData.reduce((sum, site) => sum + site.soc, 0) / sitesData.length;
    const totalCharge = sitesData.reduce((sum, site) => {
        return sum + (parseFloat(site.capacity) * site.soc / 100);
    }, 0);
    const avgEfficiency = sitesData.reduce((sum, site) => sum + site.efficiency, 0) / sitesData.length;
    const activeAlarms = alarmsData.filter(alarm => alarm.status === 'active').length;
    
    return {
        avgSoC: avgSoC.toFixed(1) + '%',
        totalCharge: totalCharge.toFixed(1) + ' MWh',
        efficiency: avgEfficiency.toFixed(1) + '%',
        activeAlarms: activeAlarms
    };
}

// 실시간 데이터 업데이트 시뮬레이션
function updateRealtimeData() {
    // SoC 업데이트
    sitesData.forEach(site => {
        const change = (Math.random() - 0.5) * 2;
        site.soc = Math.max(0, Math.min(100, site.soc + change));
        site.lastUpdate = new Date();
    });
    
    // 전력 업데이트
    sitesData.forEach(site => {
        const change = (Math.random() - 0.5) * 2;
        site.power = Math.max(0, site.power + change);
    });
    
    // 효율 업데이트
    sitesData.forEach(site => {
        const change = (Math.random() - 0.5) * 0.5;
        site.efficiency = Math.max(80, Math.min(100, site.efficiency + change));
    });
}

// 새 알람 생성 (시뮬레이션)
function generateRandomAlarm() {
    const severities = ['critical', 'warning', 'info'];
    const messages = [
        'SoC 임계값 초과',
        '효율 저하 감지',
        '온도 상승 감지',
        '통신 지연 발생',
        '정기 점검 필요',
        '배터리 전압 이상'
    ];
    
    const randomSite = sitesData[Math.floor(Math.random() * sitesData.length)];
    const randomSeverity = severities[Math.floor(Math.random() * severities.length)];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    return {
        id: `alarm_${Date.now()}`,
        severity: randomSeverity,
        site: randomSite.name,
        message: randomMessage,
        timestamp: new Date(),
        status: 'active',
        acknowledged: false
    };
}

// 데이터 초기화
function initializeData() {
    // 날짜 입력 초기값 설정
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    
    if (startDateInput) startDateInput.value = formatDate(weekAgo);
    if (endDateInput) endDateInput.value = formatDate(today);
    
    // 리포트 날짜 설정
    const reportStartDate = document.getElementById('reportStartDate');
    const reportEndDate = document.getElementById('reportEndDate');
    
    if (reportStartDate) reportStartDate.value = formatDate(weekAgo);
    if (reportEndDate) reportEndDate.value = formatDate(today);
}

// 데이터 내보내기
window.essData = {
    sites: sitesData,
    alarms: alarmsData,
    notifications: notificationsData,
    reports: reportsData,
    generateTimeSeriesData,
    generatePowerData,
    generateMultiSiteSoCData,
    generatePerformanceData,
    formatDate,
    formatTime,
    formatRelativeTime,
    calculateKPIs,
    updateRealtimeData,
    generateRandomAlarm,
    initializeData
};
