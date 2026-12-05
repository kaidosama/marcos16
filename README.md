# 📖 IDE Open Source v4.3

**Assistente de pregação, leitor bíblico offline com Dicionário Strong, estudo exegético PaRDeS e projeção em telão.**

Desenvolvido como uma ferramenta leve, gratuita e de código aberto para pregadores, professores de escola bíblica e equipes de mídia de igrejas. Funciona diretamente no navegador ou instalado como aplicativo (PWA) no Android, Windows, macOS e iOS.

---

## ✨ Funcionalidades Principais

* **📝 Editor de Esboços & Modo Púlpito:** Escreva sermões com contagem automática de palavras e tempo estimado de leitura. Ative o **Modo Púlpito** para ocultar menus, aumentar a fonte e manter a tela do dispositivo sempre acesa (*Wake Lock*).
* **⏱️ Cronômetro de Púlpito:** Temporizador regressivo configurável com alertas visuais de cor quando o tempo está acabando.
* **📜 Leitor Bíblico Offline & Dicionário Strong:**
  * Suporte a Bíblias de domínio público / licenças livres (Português e Inglês) com download para uso **100% offline**.
  * Identificação automática de termos originais em **Hebraico (AT)** e **Grego (NT)** com notas de rodapé e significados ao clicar na palavra.
  * Importação de arquivos JSON personalizados de Bíblias ou dicionários Strong.
* **🕎 Estudo PaRDeS & Calculadora de Guematria:** Roteiro de exegese para o Antigo Testamento (*Peshat, Remez, Derash, Sod*) salvo por passagem e calculadora numérica para palavras em hebraico.
* **📺 Projeção & Telão Sincronizado:**
  * Geração automática de slides a partir dos parágrafos do esboço.
  * Janela de projeção dedicada com 4 temas visuais (Escuro, Azul Profundo, Púrpura & Dourado e Claro).
  * Controle remoto via **QR Code / P2P (PeerJS)** entre celular e computador sem precisar de servidor externo.
* **💾 Backup Local Seguro:** Todos os esboços e estudos ficam salvos no dispositivo (*LocalStorage / IndexedDB*), com exportação e importação em arquivo `.json`.

---

## 📂 Estrutura do Repositório

```text
├── index.html      # Aplicação principal (HTML, CSS e JavaScript)
├── manifest.json   # Configurações de instalação PWA
├── sw.js           # Service Worker para funcionamento offline
├── icon-192.png    # Ícone do aplicativo (192x192px)
├── icon-512.png    # Ícone do aplicativo (512x512px)
└── README.md       # Documentação do projeto
```

---

## 🚀 Como Usar ou Hospedar

### 1. Pelo GitHub Pages (Recomendado)
1. Faça um *fork* ou envie os arquivos deste repositório para a sua conta no GitHub.
2. Acesse **Settings > Pages**.
3. Em **Build and deployment**, selecione a branch **`main`** e a pasta **`/ (root)`**, depois clique em **Save**.
4. Acesse o link HTTPS gerado para usar no navegador ou instalar como aplicativo no celular/PC.

### 2. Gerando Pacote para Lojas (APK / Windows)
Este projeto segue os padrões **PWA (Progressive Web App)**. Basta inserir a URL HTTPS do seu GitHub Pages no [PWABuilder](https://pwabuilder.com) para gerar pacotes instaláveis para Android (`.apk` / `.aab`) e Windows.

---

## 📄 Licença

Este projeto é distribuído sob a licença **GNU General Public License v3.0 (GPLv3)**. Você tem liberdade para usar, estudar, modificar e redistribuir este software, desde que mantenha a mesma licença aberta em trabalhos derivados.
