암기카드 사용법

■ 파일
  index.html   학생용 첫 페이지 (메뉴)
  study.html   카드 화면 (意味あて・聞き取り・単語)
  admin.html   관리자 페이지 (학생 메뉴에는 링크가 없음)
  data.js      11~24과 본문·단어
  config.js    공개 설정 (어느 과를 보여 줄지)
  common.js    공통 기능 (고칠 필요 없음)

■ GitHub에 올리는 방법
  1. 저장소에 새 폴더 card/ 를 만들고, 위 6개 파일을 그 안에 올립니다.
     (지금 쓰시는 index.html 메뉴를 덮어쓰지 않도록 폴더를 나눕니다.)
  2. 이미지·음성은 지금처럼 저장소 맨 위에 올립니다.
     config.js 의 mediaDir: "../" 가 "한 단계 위 폴더"라는 뜻입니다.
  3. 학생용 주소: https://wakuseiboy-prog.github.io/korean/card/
     관리자 주소: https://wakuseiboy-prog.github.io/korean/card/admin.html

■ 파일 이름 규칙
  본문 이미지  11-1.png, 11-2.png …  (과-번호)
  본문 음성    11-1.mp3, 11-2.mp3 …
  단어 음성    11-w1.mp3, 11-w2.mp3 …
  → 과별 목록은 「파일목록_클로바용.txt」 또는 관리자 페이지의 「파일 목록·클로바용」 탭.
  파일이 아직 없으면 그림은 안 보이고 소리도 안 날 뿐, 카드는 그대로 쓸 수 있습니다.

■ 학기 바뀔 때
  admin.html → 공개 설정 → 「2학기 (17~24과)」 → 내보내기 → config.js 다운로드
  → GitHub card/config.js 를 바꿔 올리기

■ 문장·단어 고치기 / 추가하기
  admin.html → 내용 편집 → 내보내기 → data.js 다운로드 → GitHub card/data.js 를 바꿔 올리기
  (올리기 전에 「학생 화면 미리보기」로 확인할 수 있습니다.)

■ 참고
  - 학생의 ○/× 기록은 각자 휴대폰 브라우저에 저장됩니다.
  - admin.html 은 누가 열어도 GitHub 파일은 바뀌지 않으므로 안전합니다.
