# HYUNAH & HYUNJU — Twin Kids Model Portfolio

쌍둥이 아역 모델 **이현아 (HYUNAH LEE)** & **이현주 (HYUNJU LEE)** 공식 반응형 포트폴리오 홈페이지입니다.

## 주요 기능
- **좌우 인터랙티브 스플릿 스테이지**:
  - **PC**: 각 모델 사진에 마우스를 올리면 해당 영역이 부드럽게 확장되며, 글래스모피즘 상세 프로필 카드(생년월일, 나이, 신장, 3사이즈, 컴카드 원본 보기)가 동적으로 나타납니다.
  - **모바일**: 좌우 배치를 유지하면서 각 모델을 터치하면 사진 가림 없이 하단에 프로필이 부드럽게 전환됩니다.
- **다국어 지원 (KR / JP / EN)**: 한국어, 일본어, 영어를 상단 버튼으로 즉시 전환할 수 있습니다.
- **포트폴리오 갤러리 & 라이트박스**: 카테고리별 필터링과 고화질 이미지/컴카드 뷰어(키보드·스와이프 지원)를 제공합니다.
- **GitHub Pages 무료 호스팅 최적화**: 별도 빌드 과정 없는 순수 HTML/CSS/JS로 구성되어 폴더째 올리기만 하면 바로 공개됩니다.

## GitHub Pages로 무료 홈페이지 공개하기
1. [GitHub](https://github.com) 가입 및 로그인
2. 우측 상단 **`+` → `New repository`** 클릭
   - Repository name: `twin-models-portfolio` (또는 원하는 이름)
   - **Public** 선택 후 **`Create repository`** 클릭
3. 생성된 저장소 화면에서 **`uploading an existing file`** 클릭
4. 이 폴더 안의 모든 파일(`index.html`, `styles.css`, `script.js`, `README.md`, `images/` 폴더)을 드래그 앤 드롭하고 **`Commit changes`** 클릭
5. 상단 **`Settings` → 좌측 메뉴 `Pages`** 이동
   - **Build and deployment > Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` 선택 후 **`Save`**
6. 1~2분 뒤 상단에 생성된 주소(`https://<아이디>.github.io/twin-models-portfolio/`)로 접속!

## 나중에 프로필 정보 수정하는 방법
- **나이 / 신장 / 3사이즈 변경**: `index.html`과 `script.js`의 `MODELS` 객체에서 숫자만 수정하면 PC·모바일에 동시 반영됩니다.
- **사진 추가/교체**: `images/` 폴더에 새 사진을 넣고 `index.html`의 갤러리 영역에 추가하시면 됩니다.
