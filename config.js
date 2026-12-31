// 공개 설정 (관리자 페이지 admin.html 에서 만들어서 이 파일을 바꿔 넣으세요)
window.CONFIG = {
  title: "韓国語の初歩　暗記カード",
  // 첫 페이지에 보여 줄 과
  meaning:   [11, 12, 13, 14, 15, 16],   // 1. 意味あて
  listening: [11, 12, 13, 14, 15, 16],   // 2. 聞き取り
  words:     [11, 12, 13, 14, 15, 16],   // 3. 単語
  speak:     ["002"],                    // 4. 質問に答えよう (말하기 연습 세트)
  // 이미지·음성 파일이 있는 폴더 (지금은 korean 저장소에 있는 그림·음성을 씀. "" = 이 페이지와 같은 곳)
  mediaDir: "https://wakuseiboy-prog.github.io/korean/",
  imgExt: "png",
  audioExt: "mp3",
  // 말하기 연습 음성이 있는 폴더 ("" = card 폴더 안)
  speakDir: ""
};
