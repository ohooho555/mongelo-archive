// Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹)에 나오는 값을 그대로 붙여넣으세요.
// 이 값들은 공개돼도 괜찮은 값이에요. 실제 보안은 database.rules.json이 맡아요.
export const firebaseConfig = {
  apiKey: "AIzaSyDRMwa7R5MrngB_NsaqTco9pfLYZWYsuZM",
  authDomain: "mongelo-archive.firebaseapp.com",
  projectId: "mongelo-archive",
  storageBucket: "mongelo-archive.firebasestorage.app",
  messagingSenderId: "780825236822",
  appId: "1:780825236822:web:91c363884160f9d05b32f7"
};

// 숨기기·삭제를 할 수 있는 관리자 Google 계정 (database.rules.json에도 같은 주소를 넣어야 해요)
export const ADMIN_EMAILS = ["ohsa2569@gmail.com", "ekdusvv@gmail.com"];
