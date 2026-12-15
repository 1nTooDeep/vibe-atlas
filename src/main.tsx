import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { I18nProvider, primeI18n } from "./i18n";

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Root element #root not found");

const root = createRoot(rootEl);

// 当前语言的 UI 字典（ja/ko/es/fr）是动态加载的：就绪后再挂载，
// 避免首帧先出英文、下一帧才变成本地语言的闪烁。
// 字典 chunk 拉取失败（旧页面 + 新部署）时也照常挂载，此时界面回落英文。
void primeI18n()
  .catch(() => {})
  .then(() => {
    root.render(
      <StrictMode>
        <I18nProvider>
          <App />
        </I18nProvider>
      </StrictMode>,
    );
  });
