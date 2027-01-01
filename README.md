# Mini Deck · Provence V2

iPad 6세대 가로형 4:3 데스크 대시보드. GitHub Pages 정적 웹앱.

- 현재 시각: 마노스크 · 서울 · 런던 아날로그 세계 시계와 DST 자동 반영.
- 날씨: Open-Meteo 모델 예보 (마노스크, 서울). 15분 갱신, 실패 시 저장된 예보 표시.
- 배경: Openverse의 공개 라이선스 풍경 사진, 공개 라이선스·작가·출처 링크 표시. 썸네일을 한 장씩 받아 정해진 간격으로 교체. 인터넷 장애 시 기본 사진 대체. 설정에서 사진 주제와 개인 사진 선택.
- 주식: KOSPI는 네이버 금융 장중 지수·투자자별 수급 차트 (5분마다 갱신), SOXL은 TradingView 공식 Mini Chart (AMEX:SOXL). 제공처/거래소별 지연 및 표시 제한 가능.
- 음악: YouTube의 공식 iFrame Player API를 통해 사용자가 지정한 동영상 또는 목록을 메인 화면에 표시. 링크를 로컬에 저장. ▶ 재생·일시 정지, 재생목록 이전/다음. 외부 재생이나 자동 재생이 차단되면 영상 자체 재생 버튼 또는 YouTube 링크 사용. MP3/M4A 등 로컬 파일도 지원.
- 화면 유지: 지원 기기에서 Screen Wake Lock을 요청. 시작 후 3시간 또는 프랑스 22:00 중 먼저 도달하는 조건에 해제하고 음악을 정지하며 어두운 화면을 표시. iPad 자동 잠금 2분 권장. 웹앱이 직접 OS 잠금/전원 제어를 하지는 못하며, Safari/홈 화면 실행 모드 및 OS 정책에 따라 Wake Lock 지원이 다를 수 있음.
- 개인 사진·로컬 음악은 업로드하지 않으며 재접속 시 다시 선택. 설정과 YouTube 링크는 기기 내 로컬에 저장. 외부 API 연결 시 해당 서비스에 표준 접속 정보가 전송될 수 있음.

## 설치

Safari에서 https://tsemic0127.github.io/mini-deck-provence/ 접속 → 공유 → 홈 화면에 추가. 가로 방향 사용. 설정 → 디스플레이 및 밝기 → 자동 잠금 2분 권장.

날씨: https://open-meteo.com/
풍경: https://openverse.org/
시세: https://finance.naver.com/ · https://www.tradingview.com/
