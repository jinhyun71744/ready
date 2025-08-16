# My Community (React + JSON Server)

## 프로젝트 개요

React와 JSON Server를 이용한 **커뮤니티 CRUD 연습용 프로젝트**입니다.

- 게시글 작성, 조회, 수정, 삭제(CRUD) 기능 포함
- React Router 기반 페이지 이동
- JSON Server를 이용한 목 데이터(mock API) 사용
- BAAS(Firebase/Supabase)로 확장 가능

## 기능

1. **홈 페이지**
   - 게시글 목록 조회
   - 글쓰기 페이지 이동

2. **게시글 상세 페이지**
   - 글 내용 조회
   - 수정 페이지 이동
   - 삭제 기능

3. **게시글 작성 / 수정 페이지**
   - 제목, 내용 입력
   - 등록 또는 수정

## 기술 스택

- Frontend: React, React Router DOM
- API: Axios
- Mock Backend: JSON Server
- 배포: Vercel, Netlify 가능

## 설치 및 실행 방법

1. **리포지토리 클론**

```bash
git clone <리포지토리_URL>
cd my-community
```

2. **의존성 설치**

```bash
npm install
```

3. **JSON Server 설치 및 실행**

```bash
npm install -g json-server
json-server --watch db.json --port 3001
```

4. **React 앱 실행**

```bash
npm run dev
```

- 브라우저에서 `http://localhost:5173` 접속
- JSON Server API: `http://localhost:3001/posts`

## 프로젝트 구조

```
src/
 ├─ api/
 │   └─ axios.js           # Axios 인스턴스
 ├─ pages/
 │   ├─ Home.jsx           # 게시글 목록
 │   ├─ PostDetail.jsx     # 게시글 상세
 │   ├─ PostForm.jsx       # 게시글 작성/수정
 ├─ App.jsx                # 라우터
 └─ main.jsx               # ReactDOM 렌더링
```

## 사용 예시

1. 홈에서 글 목록 확인
2. 글쓰기 버튼 클릭 → 새 글 등록
3. 게시글 클릭 → 상세 확인 → 수정/삭제 가능

## 확장 아이디어

- 댓글 기능 추가
- 로그인/회원가입 기능(Firebase Auth)
- 권한 관리: 작성자만 수정/삭제 가능
- 스타일링 개선: Tailwind / CSS Modules 적용
- 배포: Vercel / Netlify

## 라이선스

MIT
