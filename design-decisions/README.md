# UPCHESS 디자인 결정

- [공식 로고](logo.md)
- [브랜드 색상](color.md)
- [기본 글꼴](typography.md)

## UI 기반

공용 UI는 shadcn/ui의 기본 스타일을 사용한다. 컴포넌트의 크기, 간격, 모서리, 그림자와 포커스 표시는 공식 기본값을 따르고, 색상은 [UPCHESS 브랜드 팔레트](color.md)를 테마 토큰에 연결해 적용한다.

shadcn/ui 컴포넌트는 [공식 CLI](https://ui.shadcn.com/docs/cli)로 `src/shared/ui/`에 설치한다. 별도의 프로젝트 접근성 기준은 미정이다.
