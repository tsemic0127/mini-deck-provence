# Mini Deck · Provence V3.4

iPad 6세대 가로형 4:3 데스크 대시보드. GitHub Pages 정적 웹앱.

- 현재 시각: 마노스크 · 서울 · 런던 국기와 현지 날짜가 있는 24시간제 디지털 세계 시계와 DST 자동 반영.
- 위젯 편집: 세계 시계, 프랑스/한국 날씨, 음악, 개인 액자, 시세 위젯 표시/숨기기, 크기(S/M/L), 드래그 손잡이 또는 ↑↓ 이동, 기본/액자/정보 프리셋. 배치를 이 기기의 localStorage에 저장. 위젯은 자동 격자로 배열되며 추가 행은 스크롤; 음악 전용 화면과 Ambient 모드에서는 해당 전용 위젯을 표시.
- 날씨: 국기 표시, Open-Meteo (마노스크, 서울). 15분 갱신, 실패 시 저장된 예보.
- 배경: Openverse 공개 라이선스 풍경, 작가·출처 링크. 자동 모드는 마노스크 시간(일출·일몰), 계절, 프랑스·한국 공휴일에 따른 검색 테마를 적용. API 연결 실패 시 기본 테마 또는 고정 공휴일 사용.
- 개인 액자: iPad 사진/파일 다중 선택 및 Instagram에서 내려받은 ZIP 가져오기, 앨범별 슬라이드쇼. 사진은 기기 IndexedDB에 JPEG로 최대 1200px 축소 저장하며 서버에 업로드하지 않음. 사진 3,000장, 파일당 35MB, 표준 ZIP 2GB 이하; 분할/암호화 ZIP, ZIP64 및 일부 이미지 형식 미지원. Safari 사이트 데이터 삭제 또는 저장 공간 정리 시 사라질 수 있음. Instagram 실시간 연동 아님. 사진 목록은 12장 단위 썸네일을 표시하며 사진 개별/선택/앨범/현재 표시 복사본 삭제가 가능. 삭제 전 확인을 요청하고 기기 사진 앱 원본은 손대지 않음.
- 화면: 가로 화면 높이에 맞춰 상하 행을 구분. 작은 뷰포트에서는 겹침 대신 스크롤.
- 주식: KOSPI 및 SOXL의 가격과 전일 대비 등락률만 표시. 네이버 금융 직접 조회, 선택 가능한 개인 Twelve Data API 키, SOXL TradingView 숫자형 위젯 보조. 외부 제공처의 브라우저 연결/플랜 제한으로 값이 표시되지 않을 수 있으며 이 경우 저장값 또는 원문 링크를 제공. 시세는 지연 가능.
- 음악 위젯: 이전/재생·일시 정지/다음/반복 버튼을 벡터 아이콘과 원형 터치 컨트롤로 통일.
- Music Center: 별도 음악 설정, 공식 Google Identity Services OAuth 토큰 모델, YouTube Data API v3 검색/내 재생목록, 최근 선택 기록, 공식 YouTube IFrame API 플레이어. 공유 링크 보조 기능. 로컬 음악 파일 기능 삭제. Premium 혜택은 임베드에서 보장되지 않음. 일부 영상은 외부 재생이 제한됨.
- 화면 유지: 지원 기기에서 Screen Wake Lock을 요청. 시작 후 3시간 또는 프랑스 22:00 중 먼저 도달하는 조건에 해제하고 내장 플레이어를 일시 정지하며 어두운 화면 표시. iPad 자동 잠금 2분 권장. 외부 YouTube 앱 재생은 제어하지 않음.
- Google 인증 토큰은 메모리에만 유지하고 OAuth Client ID와 선택 API 키는 기기 내 localStorage. 공개 GitHub 저장소에 개인 인증값을 넣지 않음. 사적인 Google 데이터는 업로드하지 않음.

## Google 계정 연동 (최초 1회)

1. https://console.cloud.google.com/ 에서 본인 Google 계정으로 로그인한 후 새 프로젝트 생성.
2. YouTube Data API v3 활성화.
3. Google Auth Platform에서 본인만 사용하는 Personal 모드(가능한 경우), 또는 External 테스트 모드로 설정하고 자신의 계정을 테스트 사용자에 추가. YouTube 읽기 전용 범위만 요청.
4. OAuth Client ID (웹 애플리케이션) 생성. 승인된 JavaScript 원본: `https://tsemic0127.github.io`. GitHub Pages 경로를 붙이지 않음.
5. Music Center → 최초 연결 설정 → OAuth Client ID 입력 → 저장 → Google 계정 연결. 필요하면 검색 전용 API 키 입력 (YouTube Data API v3 및 HTTP 리퍼러 제한 권장). 클라이언트 시크릿은 입력하지 않음.
6. 계정 연결이 만료되면 다시 연결. Safari에서 인증 팝업을 허용해야 할 수 있음. 내장 플레이어는 YouTube가 외부 재생을 허용한 곡만 재생.

## 설치

Safari에서 https://tsemic0127.github.io/mini-deck-provence/ 접속 → 공유 → 홈 화면에 추가. 가로 방향 사용. 기존 설치는 앱을 닫고 다시 실행.

날씨: https://open-meteo.com/
풍경: https://openverse.org/
시세: https://finance.naver.com/ · https://www.tradingview.com/ · https://twelvedata.com/
