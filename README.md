# 게시판 프로젝트

Express.js와 SQLite를 사용한 백엔드 API 서버와 React + Vite를 사용한 프론트엔드로 구성된 게시판 애플리케이션입니다.

## 기술 스택

### Backend
- Node.js + Express.js
- SQLite

### Frontend
- React 18
- Vite
- Axios

## 기능

- 게시글 목록 조회 (페이지네이션 지원)
- 게시글 상세 조회
- 게시글 작성
- 게시글 수정
- 게시글 삭제
- 반응형 웹 UI

## API 엔드포인트

### 게시글 목록 조회
```
GET /api/posts?page=1&limit=10
```

### 게시글 상세 조회
```
GET /api/posts/:id
```

### 게시글 작성
```
POST /api/posts
Content-Type: application/json

{
  "title": "제목",
  "content": "내용",
  "author": "작성자 (선택사항)"
}
```

### 게시글 수정
```
PUT /api/posts/:id
Content-Type: application/json

{
  "title": "수정된 제목",
  "content": "수정된 내용"
}
```

### 게시글 삭제
```
DELETE /api/posts/:id
```

### Health Check
```
GET /health
```

## 로컬 실행

### Backend 실행

#### 1. 의존성 설치
```bash
npm install
```

#### 2. 서버 실행
```bash
npm start
```

개발 모드 (nodemon):
```bash
npm run dev
```

서버는 `http://localhost:3000`에서 실행됩니다.

### Frontend 실행

#### 1. 프론트엔드 디렉토리로 이동
```bash
cd frontend
```

#### 2. 의존성 설치
```bash
npm install
```

#### 3. 개발 서버 실행
```bash
npm run dev
```

프론트엔드는 `http://localhost:5173`에서 실행됩니다.

#### 4. 프로덕션 빌드
```bash
npm run build
```

## Docker를 사용한 배포

### Docker Compose 사용 (권장)

프론트엔드와 백엔드를 함께 실행:

```bash
docker-compose up -d
```

프론트엔드는 `http://localhost` (포트 80)에서 접속할 수 있습니다.
백엔드 API는 `http://localhost:3000`에서 접속할 수 있습니다.

컨테이너 중지:
```bash
docker-compose down
```

### 개별 Docker 이미지 빌드

#### Backend
```bash
docker build -t board-server .
docker run -d -p 3000:3000 -v $(pwd)/data:/app/data --name board-server board-server
```

#### Frontend
```bash
cd frontend
docker build -t board-frontend .
docker run -d -p 80:80 --name board-frontend board-frontend
```

## 환경 변수

- `PORT`: 서버 포트 (기본값: 3000)
- `DB_PATH`: 데이터베이스 파일 경로 (기본값: ./board.db)

## 데이터베이스

SQLite 데이터베이스를 사용하며, `data` 디렉토리에 저장됩니다.
Docker를 사용할 경우 볼륨 마운트를 통해 데이터가 영구 저장됩니다.

