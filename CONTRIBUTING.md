# 기여 가이드

ESS 성능평가 시스템 프로젝트에 기여해주셔서 감사합니다!

## 개발 환경 설정

### 필수 요구사항
- 최신 웹 브라우저 (Chrome, Firefox, Safari, Edge)
- Git
- 텍스트 에디터 또는 IDE (VS Code 권장)

### 로컬 개발 시작하기

```bash
# 저장소 클론
git clone https://github.com/accent2green-del/ESS2.git
cd ESS2

# 브랜치 생성
git checkout -b feature/your-feature-name

# 로컬 서버 실행
python -m http.server 8000
# 또는
npx http-server -p 8000
```

## 코딩 컨벤션

### JavaScript
- ES6+ 문법 사용
- `const`와 `let` 사용 (`var` 사용 금지)
- 세미콜론 사용
- camelCase 네이밍
- 함수와 변수에 명확한 이름 사용

```javascript
// 좋은 예
const calculateAverageSoC = (sites) => {
    return sites.reduce((sum, site) => sum + site.soc, 0) / sites.length;
};

// 나쁜 예
var calc = function(s) {
    return s.reduce((a, b) => a + b.soc, 0) / s.length;
};
```

### CSS
- BEM 또는 의미 있는 클래스명 사용
- CSS 변수 활용
- 모바일 우선 반응형 디자인

```css
/* 좋은 예 */
.chart-card {
    background: var(--bg-primary);
    border-radius: var(--radius-lg);
}

/* 나쁜 예 */
.cc {
    background: #fff;
    border-radius: 12px;
}
```

### HTML
- 시맨틱 HTML 사용
- 접근성 고려 (ARIA 레이블)
- 명확한 ID와 클래스명

## 커밋 메시지 규칙

[Conventional Commits](https://www.conventionalcommits.org/) 형식 사용:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type
- `feat`: 새로운 기능
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 코드 포맷팅 (기능 변경 없음)
- `refactor`: 코드 리팩토링
- `test`: 테스트 추가/수정
- `chore`: 빌드 프로세스나 도구 변경

### 예시

```
feat(dashboard): 실시간 SoC 차트 추가

- Chart.js를 사용한 라인 차트 구현
- 10초 간격 자동 업데이트
- 반응형 디자인 적용

Closes #123
```

## Pull Request 프로세스

1. **Fork & Clone**: 저장소를 포크하고 로컬에 클론
2. **Branch**: 기능 브랜치 생성 (`feature/`, `fix/`, `docs/`)
3. **Develop**: 변경사항 개발 및 테스트
4. **Commit**: 의미 있는 커밋 메시지 작성
5. **Push**: 원격 브랜치에 푸시
6. **PR**: Pull Request 생성
7. **Review**: 코드 리뷰 및 피드백 반영
8. **Merge**: 승인 후 병합

### PR 템플릿

```markdown
## 변경 내용
간단한 변경 내용 요약

## 관련 이슈
Closes #이슈번호

## 테스트 방법
1. 단계별 테스트 방법
2. 예상 결과

## 스크린샷 (선택사항)
UI 변경이 있는 경우 스크린샷 첨부

## 체크리스트
- [ ] 코드가 제대로 동작함
- [ ] 반응형 디자인 테스트 완료
- [ ] 브라우저 호환성 확인
- [ ] 문서 업데이트
```

## 브랜치 전략

- `main`: 프로덕션 브랜치 (안정 버전)
- `develop`: 개발 브랜치
- `feature/*`: 기능 개발
- `fix/*`: 버그 수정
- `docs/*`: 문서 작업

## 테스트

### 수동 테스트
- 모든 페이지 네비게이션 확인
- 각 기능 동작 확인
- 반응형 디자인 테스트 (모바일/태블릿/데스크톱)
- 브라우저 호환성 확인

### 브라우저 테스트
- Chrome (최신)
- Firefox (최신)
- Safari (최신)
- Edge (최신)

## 이슈 보고

버그나 기능 제안은 GitHub Issues를 통해 제출해주세요.

### 버그 리포트 템플릿

```markdown
**버그 설명**
간단명료한 버그 설명

**재현 방법**
1. '...'로 이동
2. '...'를 클릭
3. '...'까지 스크롤
4. 에러 확인

**예상 동작**
예상했던 동작 설명

**실제 동작**
실제로 발생한 동작

**스크린샷**
가능하다면 스크린샷 첨부

**환경**
- OS: [예: Windows 10]
- 브라우저: [예: Chrome 118]
- 화면 크기: [예: 1920x1080]
```

## 질문이나 도움이 필요하신가요?

- GitHub Issues에 질문 작성
- 프로젝트 관리자에게 연락

## 행동 강령

우리는 모든 기여자가 존중받는 환경을 만들기 위해 노력합니다:

- 다른 의견 존중
- 건설적인 비판
- 커뮤니티 중심 사고
- 전문적인 태도 유지

## 라이선스

기여하신 코드는 프로젝트의 MIT 라이선스 하에 제공됩니다.

---

다시 한번 기여해주셔서 감사합니다! 🎉
