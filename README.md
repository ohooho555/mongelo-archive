# 몬젤 외모정병 아카이브

이다연 졸업전시 웹사이트. GitHub Pages(화면) + Firebase Realtime Database(글 저장) + Firebase Auth(관리자 로그인).

## 파일
- `index.html` — 사이트 전체
- `firebase-config.js` — Firebase 연결값, 관리자 이메일
- `database.rules.json` — 저장소 보안 규칙 (누구나 쓰기·읽기, 숨기기·삭제는 관리자만)
- `assets/`, `fonts/` — 로고, 캐릭터, 아이콘, Pretendard(SIL OFL 1.1)

## 관리자
- 키보드 `Ctrl+Shift+H`(Mac은 `Cmd+Shift+H`도 됨), 로고 빠르게 5번 클릭, 또는 주소 끝 `#admin` → [Google로 로그인]
- `ADMIN_EMAILS`에 있는 계정만 카드의 [숨기기]/[삭제]가 보이고 실행됨
- 삭제는 [삭제] → 3초 안에 [정말 삭제?]를 한 번 더 눌러야 함. 되돌릴 수 없음

## 알아둘 점
- 숨긴 글은 화면에서만 빠지고 저장소에는 남아 있음 (완전히 지우려면 삭제)
- 링크만 있으면 누구나 글을 쓸 수 있음
- Chrome / Edge / Safari 권장 (Firefox 126 미만은 화면 비율 맞춤 미지원)
