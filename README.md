# Mini Deck · Provence

iPad 6세대, iPadOS 17용 경량 4:3 가로형 대시보드. 외부 라이브러리나 빌드 도구 없이 실행합니다.

## GitHub Pages 무료 배포

1. GitHub에서 새 **Public** repository를 만든다 (예: mini-deck).
2. 이 ZIP을 압축 해제하고 안의 모든 파일(특히 index.html)을 저장소의 main 브랜치 루트에 올린다.
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → main / (root) → Save.
4. Pages에서 표시되는 HTTPS 주소를 iPad Safari로 연다. 공유 → 홈 화면에 추가.
5. 가로 방향으로 사용하고 필요하면 iPad 설정 → 디스플레이 및 밝기 → 자동 잠금을 조정한다.

## 기능
- Europe/Paris 실시간 시계와 날짜
- Open-Meteo의 Manosque 날씨 예보 (모델 기반, 15분 간격 갱신)
- 기본 풍경, 사용자 사진 슬라이드쇼, 느린 확대 효과, 야간 모드
- 사용자가 선택한 음악 파일 재생, 이전/다음, 반복, 음소거, 탐색
- 사용자가 추가한 YouTube 링크의 공식 임베드 플레이어 (동영상/재생목록)
- 오프라인 기본 화면 캐시, 기본 설정 로컬 저장

사진·음악 원본은 서버에 업로드되지 않으며 새로고침하면 다시 선택해야 한다.
YouTube는 자동 재생 및 외부 임베드가 제한될 수 있다. 음악은 초기 사용자 조작이 필요할 수 있다. iPad 실기기에서 최종 테스트 권장.
날씨 데이터: https://open-meteo.com/
