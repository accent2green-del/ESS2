# ESS 성능평가 시스템

에너지 저장 시스템(Energy Storage System)의 실시간 모니터링 및 성능 평가를 위한 대시보드 웹 애플리케이션입니다.

## 주요 기능

### 1. 실시간 대시보드
- **KPI 카드**: 평균 SoC, 총 충전량, 라운드트립 효율, 활성 알람 수
- **실시간 차트**: 
  - 전력 추이 (충전/방전)
  - SoC 변화 (여러 사이트)
  - 에너지 처리량
- **알람 피드**: 최근 발생한 알람 목록
- **자동 업데이트**: 10초마다 실시간 데이터 갱신

### 2. 사이트 관리
- 각 발전소별 상태 모니터링
- 주요 메트릭 표시 (SoC, 전력, 효율, 용량)
- 사이트 상태: 운영중, 점검중, 중단
- 카드 형식의 직관적인 UI

### 3. 성능 분석
- 효율, 용량, 가용성 분석
- 일별/주별/월별 분석
- 사이트별 성능 비교
- 차트 및 테이블 뷰
- 데이터 내보내기 기능

### 4. 알람 관리
- 심각도별 필터링 (긴급, 경고, 정보)
- 알람 확인 및 처리
- 발생 시간 추적
- 실시간 알람 알림

### 5. 리포트
- 일일/주간/월간 성능 리포트 생성
- 사이트별 또는 전체 사이트 리포트
- PDF 다운로드
- 최근 리포트 목록

### 6. 시스템 설정
- 알람 임계값 설정
- 알림 방식 설정 (이메일, SMS, 푸시)
- 사용자 권한 관리

## 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: 
  - CSS 변수를 사용한 테마 관리
  - Flexbox & Grid 레이아웃
  - 반응형 디자인 (모바일, 태블릿, 데스크톱)
- **JavaScript (ES6+)**:
  - Vanilla JS (프레임워크 없음)
  - 모듈화된 코드 구조
  - 실시간 데이터 업데이트
- **Chart.js**: 데이터 시각화
- **Font Awesome**: 아이콘

## 프로젝트 구조

```
webapp/
├── index.html           # 메인 HTML 파일
├── css/
│   └── styles.css       # 모든 스타일 정의
├── js/
│   ├── data.js          # 데이터 관리 및 샘플 데이터
│   ├── charts.js        # Chart.js 설정 및 차트 생성
│   └── app.js           # 메인 애플리케이션 로직
├── assets/
│   └── images/          # 이미지 파일
├── data/                # 추가 데이터 파일
└── README.md
```

## 설치 및 실행

### 1. 로컬 실행
```bash
# 프로젝트 클론
git clone <repository-url>
cd webapp

# 간단한 HTTP 서버 실행
python -m http.server 8000
# 또는
npx http-server -p 8000

# 브라우저에서 접속
# http://localhost:8000
```

### 2. 라이브 서버 (VS Code)
- VS Code에서 Live Server 확장 설치
- index.html 우클릭 → "Open with Live Server"

## 샘플 데이터

시스템에는 다음과 같은 샘플 데이터가 포함되어 있습니다:

### 사이트
- 서울 A 발전소 (50 MWh)
- 부산 B 발전소 (40 MWh)
- 대전 C 발전소 (35 MWh)
- 광주 D 발전소 (45 MWh)

### 데이터 생성
- 24시간 시계열 데이터 자동 생성
- 실시간 시뮬레이션 (10초마다 업데이트)
- 랜덤 알람 생성 (5% 확률)

## 주요 기능 상세

### 반응형 디자인
- **Desktop** (>1024px): 풀 레이아웃
- **Tablet** (768px-1024px): 조정된 그리드
- **Mobile** (<768px): 단일 컬럼, 햄버거 메뉴

### 실시간 업데이트
- 10초 간격으로 데이터 갱신
- SoC, 전력, 효율 값 변화
- 새로운 알람 랜덤 생성
- 차트 자동 업데이트

### 사용자 인터페이스
- 직관적인 네비게이션
- 색상 코딩된 알람 (긴급-빨강, 경고-주황, 정보-파랑)
- 호버 효과 및 트랜지션
- 접근성 고려 (ARIA 레이블)

## 커스터마이징

### 테마 색상 변경
`css/styles.css` 파일의 `:root` 변수 수정:

```css
:root {
    --primary-color: #0969da;
    --success-color: #10b981;
    --warning-color: #f59e0b;
    --danger-color: #ef4444;
    /* ... */
}
```

### 데이터 소스 연결
`js/data.js` 파일의 함수를 실제 API로 교체:

```javascript
// 예시
async function fetchSitesData() {
    const response = await fetch('/api/sites');
    return await response.json();
}
```

### 업데이트 간격 조정
`js/app.js`의 `startRealtimeUpdates` 함수에서 간격 수정:

```javascript
updateInterval = setInterval(() => {
    // ...
}, 10000); // 밀리초 단위
```

## 브라우저 지원

- Chrome/Edge (최신 버전)
- Firefox (최신 버전)
- Safari (최신 버전)
- 모바일 브라우저 (iOS Safari, Chrome Mobile)

## 성능 최적화

- Chart.js 레이지 로딩
- 차트 애니메이션 최적화
- 효율적인 DOM 업데이트
- CSS 하드웨어 가속 활용

## 보안 고려사항

현재는 프론트엔드 전용 데모입니다. 프로덕션 환경에서는:

- 인증/인가 구현 필요
- HTTPS 사용
- API 키 보안
- CORS 정책 설정
- 입력 값 검증

## 향후 개선 사항

- [ ] 백엔드 API 연동
- [ ] 사용자 인증 시스템
- [ ] 데이터베이스 통합
- [ ] WebSocket 실시간 통신
- [ ] 고급 분석 기능
- [ ] 다국어 지원 (i18n)
- [ ] 오프라인 지원 (PWA)
- [ ] 단위 테스트 추가

## 라이선스

MIT License

## 기여

이슈 제보 및 Pull Request를 환영합니다!

## 연락처

프로젝트 관련 문의: [이메일 주소]
