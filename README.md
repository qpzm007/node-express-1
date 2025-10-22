# D.I. Optical - Company Website

D.I. Optical 회사 홈페이지입니다. Express.js 기반의 Node.js 백엔드와 반응형 프론트엔드로 구성되어 있습니다.

## 프로젝트 구조

```
node-express-1/
├── public/
│   ├── css/
│   │   └── style.css           # 메인 스타일시트
│   ├── js/
│   │   └── main.js             # JavaScript 기능
│   ├── includes/
│   │   ├── header.html         # 헤더 컴포넌트
│   │   └── footer.html         # 푸터 컴포넌트
│   └── images/
│       ├── slider/             # 슬라이더 이미지
│       ├── products/           # 제품 이미지
│       └── gallery/            # 갤러리 이미지
├── views/
│   └── index.html              # 메인 페이지
├── routes/
│   └── index.js                # 라우트 설정
└── app.js                      # Express 앱 설정
```

## 주요 기능

- 반응형 디자인 (모바일, 태블릿, 데스크톱)
- 자동 이미지 슬라이더
- 군수용/민수용 제품 섹션
- 갤러리 및 비디오 섹션
- 모바일 네비게이션 메뉴
- 스무스 스크롤 애니메이션
## 🖇️ 준비 및 확인사항

### 지원 Node 버전
- 8, 10, 12, 14, 16, 18
- ⚠️ 로컬/테스트 환경과 클라우드타입에서 설정한 Node 버전이 상이한 경우 정상적으로 빌드되지 않을 수 있습니다.

### 패키지 명세
- 빌드 시 어플리케이션에 사용된 패키지를 설치하기 위해서는 `package.json`, `package-json.json`, `yarn.lock` 중 1개의 파일이 저장소에 반영되어 있어야합니다.
## ⌨️ 명령어

### Install

```bash
  npm ci
```

### Start

```bash
  npm start
```


## 🏷️ 환경변수

- `NODE_ENV`: production(default) 


## 💬 문제해결

- [클라우드타입 Docs](https://docs.cloudtype.io/)

- [클라우드타입 FAQ](https://help.cloudtype.io/guide/faq)

- [Discord](https://discord.gg/U7HX4BA6hu)


## 📄 License

[MIT](https://choosealicense.com/licenses/mit/)


