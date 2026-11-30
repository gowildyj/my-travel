# My Travel

가족 여행을 위한 옌타이 여행 앱입니다. 여행지 가이드, 날짜별 일정, 장소·음식·식당 탐색, 여행 중국어, 체크리스트와 예약을 모바일에서 볼 수 있습니다.

## 로컬 개발

GitHub Actions와 같은 Node.js 24를 사용합니다.

```sh
npm ci
npm run dev
npm run build
npm run lint
```

Vite의 `/my-travel/` 베이스 경로에서 앱을 엽니다. GitHub Pages에서도 HashRouter를 사용하므로 `#/trips/yantai-2027/destination` 같은 상세 링크를 직접 열거나 새로고침할 수 있습니다.

여행 콘텐츠 모델, 저장 호환성과 확인 절차는 [개발 문서](docs/travel-content.md)에 정리되어 있습니다.

여행 관리 화면의 **앱 버전 및 업데이트**에서 배포 버전을 확인할 수 있습니다. 빌드 메타데이터와 확인 정책은 [앱 업데이트 개발 문서](docs/app-updates.md)에 정리되어 있습니다.
