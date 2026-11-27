// Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹)에 나오는 값을 그대로 붙여넣으세요.
// 이 값들은 공개돼도 괜찮은 값이에요. 실제 보안은 firestore.rules가 맡아요.
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "",
  appId: ""
};

// 숨기기·삭제를 할 수 있는 관리자 Google 계정 (firestore.rules에도 같은 주소를 넣어야 해요)
export const ADMIN_EMAILS = ["ADMIN@gmail.com"];
