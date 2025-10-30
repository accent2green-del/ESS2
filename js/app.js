// 메인 애플리케이션 로직

// 전역 상태
let currentPage = 'dashboard';
let updateInterval = null;
let selectedSite = 'all';
let alarmSeverityFilter = 'all';

// DOM 요소
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const mainContent = document.getElementById('mainContent');
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');

// 초기화
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    console.log('ESS 성능평가 시스템 초기화 중...');
    
    // 데이터 초기화
    window.essData.initializeData();
    
    // 차트 초기화
    window.essCharts.initializeCharts();
    
    // KPI 업데이트
    updateKPIs();
    
    // 알람 리스트 렌더링
    renderAlarmList();
    
    // 사이트 그리드 렌더링
    renderSitesGrid();
    
    // 성능 테이블 렌더링
    renderPerformanceTable();
    
    // 알람 테이블 렌더링
    renderAlarmsTable();
    
    // 리포트 리스트 렌더링
    renderReportList();
    
    // 알림 렌더링
    renderNotifications();
    
    // 이벤트 리스너 설정
    setupEventListeners();
    
    // 실시간 업데이트 시작
    startRealtimeUpdates();
    
    // 마지막 업데이트 시간 표시
    updateLastUpdateTime();
    
    console.log('초기화 완료!');
}

// 이벤트 리스너 설정
function setupEventListeners() {
    // 메뉴 토글
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleSidebar);
    }
    
    // 네비게이션 아이템
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            navigateToPage(page);
        });
    });
    
    // 알림 버튼
    const notificationBtn = document.getElementById('notificationBtn');
    const notificationPopover = document.getElementById('notificationPopover');
    const closeNotifications = document.getElementById('closeNotifications');
    
    if (notificationBtn && notificationPopover) {
        notificationBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            notificationPopover.classList.toggle('show');
        });
    }
    
    if (closeNotifications && notificationPopover) {
        closeNotifications.addEventListener('click', () => {
            notificationPopover.classList.remove('show');
        });
    }
    
    // 팝오버 외부 클릭시 닫기
    document.addEventListener('click', (e) => {
        if (notificationPopover && !notificationPopover.contains(e.target) && 
            e.target !== notificationBtn) {
            notificationPopover.classList.remove('show');
        }
    });
    
    // 차트 인터벌 버튼
    const chartBtns = document.querySelectorAll('.chart-btn');
    chartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            chartBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const interval = btn.dataset.interval;
            window.essCharts.handleChartIntervalChange(interval);
        });
    });
    
    // 사이트 필터
    const siteFilter = document.getElementById('siteFilter');
    if (siteFilter) {
        siteFilter.addEventListener('change', (e) => {
            selectedSite = e.target.value;
            updateDashboardData();
        });
    }
    
    // 알람 필터
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            alarmSeverityFilter = btn.dataset.severity;
            renderAlarmsTable();
        });
    });
    
    // 성능 분석 필터
    const performanceMetric = document.getElementById('performanceMetric');
    const performancePeriod = document.getElementById('performancePeriod');
    
    if (performanceMetric) {
        performanceMetric.addEventListener('change', () => {
            window.essCharts.createPerformanceChart();
        });
    }
    
    if (performancePeriod) {
        performancePeriod.addEventListener('change', () => {
            window.essCharts.createPerformanceChart();
        });
    }
}

// 사이드바 토글
function toggleSidebar() {
    sidebar.classList.toggle('show');
}

// 페이지 네비게이션
function navigateToPage(pageName) {
    currentPage = pageName;
    
    // 모든 페이지 숨기기
    pages.forEach(page => page.classList.remove('active'));
    
    // 모든 네비게이션 아이템 비활성화
    navItems.forEach(item => item.classList.remove('active'));
    
    // 선택된 페이지 표시
    const selectedPage = document.getElementById(`${pageName}Page`);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
    
    // 선택된 네비게이션 아이템 활성화
    const selectedNavItem = document.querySelector(`.nav-item[data-page="${pageName}"]`);
    if (selectedNavItem) {
        selectedNavItem.classList.add('active');
    }
    
    // 모바일에서 사이드바 닫기
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('show');
    }
}

// KPI 업데이트
function updateKPIs() {
    const kpis = window.essData.calculateKPIs();
    
    const avgSoCElement = document.getElementById('avgSoC');
    const totalChargeElement = document.getElementById('totalCharge');
    const efficiencyElement = document.getElementById('efficiency');
    const activeAlarmsElement = document.getElementById('activeAlarms');
    
    if (avgSoCElement) avgSoCElement.textContent = kpis.avgSoC;
    if (totalChargeElement) totalChargeElement.textContent = kpis.totalCharge;
    if (efficiencyElement) efficiencyElement.textContent = kpis.efficiency;
    if (activeAlarmsElement) activeAlarmsElement.textContent = kpis.activeAlarms;
}

// 알람 리스트 렌더링
function renderAlarmList() {
    const alarmList = document.getElementById('alarmList');
    if (!alarmList) return;
    
    const recentAlarms = window.essData.alarms
        .filter(alarm => alarm.status === 'active')
        .slice(0, 5);
    
    alarmList.innerHTML = recentAlarms.map(alarm => `
        <div class="alarm-item ${alarm.severity}">
            <span class="alarm-badge ${alarm.severity}">${getSeverityLabel(alarm.severity)}</span>
            <div class="alarm-content">
                <div class="site">${alarm.site}</div>
                <div class="message">${alarm.message}</div>
            </div>
            <div class="alarm-time">${window.essData.formatRelativeTime(alarm.timestamp)}</div>
        </div>
    `).join('');
}

// 사이트 그리드 렌더링
function renderSitesGrid() {
    const sitesGrid = document.getElementById('sitesGrid');
    if (!sitesGrid) return;
    
    sitesGrid.innerHTML = window.essData.sites.map(site => `
        <div class="site-card">
            <div class="site-header">
                <h3 class="site-name">${site.name}</h3>
                <span class="site-status ${site.status}">${getStatusLabel(site.status)}</span>
            </div>
            <div class="site-metrics">
                <div class="metric">
                    <div class="metric-label">SoC</div>
                    <div class="metric-value">${site.soc.toFixed(1)}%</div>
                </div>
                <div class="metric">
                    <div class="metric-label">전력</div>
                    <div class="metric-value">${site.power.toFixed(1)} MW</div>
                </div>
                <div class="metric">
                    <div class="metric-label">효율</div>
                    <div class="metric-value">${site.efficiency.toFixed(1)}%</div>
                </div>
                <div class="metric">
                    <div class="metric-label">용량</div>
                    <div class="metric-value">${site.capacity}</div>
                </div>
            </div>
        </div>
    `).join('');
}

// 성능 테이블 렌더링
function renderPerformanceTable() {
    const tbody = document.getElementById('performanceTableBody');
    if (!tbody) return;
    
    const performanceData = window.essData.generatePerformanceData();
    
    tbody.innerHTML = performanceData.map(data => `
        <tr>
            <td>${data.site}</td>
            <td>${data.efficiency}%</td>
            <td>${data.availability}%</td>
            <td>${data.energy}</td>
            <td>
                <span class="site-status ${data.status}">${getStatusLabel(data.status)}</span>
            </td>
        </tr>
    `).join('');
}

// 알람 테이블 렌더링
function renderAlarmsTable() {
    const tbody = document.getElementById('alarmsTableBody');
    if (!tbody) return;
    
    let filteredAlarms = window.essData.alarms;
    
    if (alarmSeverityFilter !== 'all') {
        filteredAlarms = filteredAlarms.filter(alarm => alarm.severity === alarmSeverityFilter);
    }
    
    tbody.innerHTML = filteredAlarms.map(alarm => `
        <tr>
            <td>
                <span class="alarm-badge ${alarm.severity}">${getSeverityLabel(alarm.severity)}</span>
            </td>
            <td>${alarm.site}</td>
            <td>${alarm.message}</td>
            <td>${window.essData.formatRelativeTime(alarm.timestamp)}</td>
            <td>
                <span class="site-status ${alarm.status === 'active' ? 'online' : 'offline'}">
                    ${alarm.status === 'active' ? '활성' : '해결됨'}
                </span>
            </td>
            <td>
                ${alarm.status === 'active' && !alarm.acknowledged ? 
                    '<button class="btn btn-primary" onclick="acknowledgeAlarm(\'' + alarm.id + '\')">확인</button>' : 
                    '<span style="color: #6b7280;">확인됨</span>'}
            </td>
        </tr>
    `).join('');
}

// 알람 확인 처리
function acknowledgeAlarm(alarmId) {
    const alarm = window.essData.alarms.find(a => a.id === alarmId);
    if (alarm) {
        alarm.acknowledged = true;
        renderAlarmsTable();
        renderAlarmList();
        updateKPIs();
    }
}

// 리포트 리스트 렌더링
function renderReportList() {
    const reportList = document.getElementById('reportList');
    if (!reportList) return;
    
    reportList.innerHTML = window.essData.reports.map(report => `
        <div class="report-item">
            <div class="report-info">
                <div class="report-name">${report.name}</div>
                <div class="report-date">${window.essData.formatDate(report.date)} · ${report.site}</div>
            </div>
            <div class="report-actions">
                <button title="다운로드">
                    <i class="fas fa-download"></i>
                </button>
                <button title="공유">
                    <i class="fas fa-share-alt"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// 알림 렌더링
function renderNotifications() {
    const notificationList = document.getElementById('notificationList');
    const notificationBadge = document.getElementById('notificationBadge');
    
    if (!notificationList) return;
    
    const unreadCount = window.essData.notifications.filter(n => !n.read).length;
    
    if (notificationBadge) {
        if (unreadCount > 0) {
            notificationBadge.textContent = unreadCount;
            notificationBadge.style.display = 'block';
        } else {
            notificationBadge.style.display = 'none';
        }
    }
    
    notificationList.innerHTML = window.essData.notifications.map(notif => `
        <div class="notification-item ${notif.read ? '' : 'unread'}" onclick="markNotificationAsRead('${notif.id}')">
            <div class="notification-title">${notif.title}</div>
            <div class="notification-message">${notif.message}</div>
            <div class="notification-time">${window.essData.formatRelativeTime(notif.timestamp)}</div>
        </div>
    `).join('');
}

// 알림 읽음 처리
function markNotificationAsRead(notifId) {
    const notif = window.essData.notifications.find(n => n.id === notifId);
    if (notif) {
        notif.read = true;
        renderNotifications();
    }
}

// 마지막 업데이트 시간 표시
function updateLastUpdateTime() {
    const lastUpdateElement = document.getElementById('lastUpdate');
    if (lastUpdateElement) {
        const now = new Date();
        lastUpdateElement.textContent = window.essData.formatTime(now);
    }
}

// 대시보드 데이터 업데이트
function updateDashboardData() {
    updateKPIs();
    renderAlarmList();
    window.essCharts.updateCharts();
    updateLastUpdateTime();
}

// 실시간 업데이트 시작
function startRealtimeUpdates() {
    // 10초마다 데이터 업데이트
    updateInterval = setInterval(() => {
        window.essData.updateRealtimeData();
        
        if (currentPage === 'dashboard') {
            updateDashboardData();
        }
        
        // 5% 확률로 새 알람 생성
        if (Math.random() < 0.05) {
            const newAlarm = window.essData.generateRandomAlarm();
            window.essData.alarms.unshift(newAlarm);
            renderAlarmList();
            
            if (currentPage === 'alarms') {
                renderAlarmsTable();
            }
        }
    }, 10000);
}

// 실시간 업데이트 중지
function stopRealtimeUpdates() {
    if (updateInterval) {
        clearInterval(updateInterval);
        updateInterval = null;
    }
}

// 유틸리티 함수
function getSeverityLabel(severity) {
    const labels = {
        'critical': '긴급',
        'warning': '경고',
        'info': '정보'
    };
    return labels[severity] || severity;
}

function getStatusLabel(status) {
    const labels = {
        'online': '운영중',
        'offline': '중단',
        'maintenance': '점검중'
    };
    return labels[status] || status;
}

// 전역 함수로 내보내기 (HTML에서 사용)
window.acknowledgeAlarm = acknowledgeAlarm;
window.markNotificationAsRead = markNotificationAsRead;

// 페이지 언로드시 정리
window.addEventListener('beforeunload', () => {
    stopRealtimeUpdates();
});

console.log('app.js 로드 완료');
