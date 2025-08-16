/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_KEY: string;
  readonly VITE_API_URL: string;
  // 여기에 필요한 환경변수를 추가하세요
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
