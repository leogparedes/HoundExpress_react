import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  html, body { height: 100%; }

  body {
    margin: 0;
    font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
    color: ${({ theme }) => theme.colors.text};
    background:
      radial-gradient(900px 500px at 15% 10%, rgba(43,107,255,0.25), transparent 60%),
      radial-gradient(800px 500px at 85% 20%, rgba(34,197,94,0.14), transparent 60%),
      linear-gradient(180deg, ${({ theme }) => theme.colors.bg}, ${({ theme }) => theme.colors.bg2});
  }

  a { color: inherit; text-decoration: none; }
  button, input, select { font: inherit; }
  h1, h2, h3, p { margin: 0; }
`;
