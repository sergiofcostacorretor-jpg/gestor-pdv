; Instalador do FCosta Gestor (NSIS). Construído automaticamente pelo GitHub Actions
; (veja .github/workflows/construir-instalador.yml) ou localmente com construir.sh
Unicode true
SetCompressor /SOLID lzma
!include "MUI2.nsh"

!ifndef APP_VERSAO
  !define APP_VERSAO "0.0.0"
!endif
!define APP_NOME "FCosta Gestor PDV"

Name "${APP_NOME}"
OutFile "FCostaGestor-Instalador.exe"
InstallDir "$PROGRAMFILES\FCosta Gestor PDV"
InstallDirRegKey HKLM "Software\FCosta Gestor PDV" "Install_Dir"
RequestExecutionLevel admin
BrandingText "${APP_NOME} ${APP_VERSAO}"

VIProductVersion "${APP_VERSAO}.0"
VIAddVersionKey /LANG=1046 "ProductName" "${APP_NOME}"
VIAddVersionKey /LANG=1046 "CompanyName" "FCosta Gestor"
VIAddVersionKey /LANG=1046 "FileDescription" "Instalador do ${APP_NOME}"
VIAddVersionKey /LANG=1046 "FileVersion" "${APP_VERSAO}"
VIAddVersionKey /LANG=1046 "ProductVersion" "${APP_VERSAO}"
VIAddVersionKey /LANG=1046 "LegalCopyright" "FCosta Gestor"
VIAddVersionKey /LANG=1046 "OriginalFilename" "FCostaGestor-Instalador.exe"
VIAddVersionKey /LANG=1046 "InternalName" "FCostaGestor-Instalador"
VIAddVersionKey /LANG=1046 "Comments" "Instala o FCosta Gestor (sistema de caixa e estoque que abre no navegador)"

!define MUI_ICON "icon.ico"
!define MUI_UNICON "icon.ico"
!define MUI_WELCOMEFINISHPAGE_BITMAP "modern-wizard.bmp"
!define MUI_ABORTWARNING
!define MUI_FINISHPAGE_RUN "$INSTDIR\fcosta-gestor.html"
!define MUI_FINISHPAGE_RUN_TEXT "Abrir o FCosta Gestor PDV agora"

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "PortugueseBR"

Section "Instalar"
  SetOutPath "$INSTDIR"
  File "fcosta-gestor.html"
  File "icon.ico"
  WriteUninstaller "$INSTDIR\Uninstall.exe"

  CreateShortcut "$DESKTOP\FCosta Gestor PDV.lnk" "$INSTDIR\fcosta-gestor.html" "" "$INSTDIR\icon.ico"
  CreateDirectory "$SMPROGRAMS\FCosta Gestor PDV"
  CreateShortcut "$SMPROGRAMS\FCosta Gestor PDV\FCosta Gestor PDV.lnk" "$INSTDIR\fcosta-gestor.html" "" "$INSTDIR\icon.ico"
  CreateShortcut "$SMPROGRAMS\FCosta Gestor PDV\Desinstalar.lnk" "$INSTDIR\Uninstall.exe"

  WriteRegStr HKLM "Software\FCosta Gestor PDV" "Install_Dir" "$INSTDIR"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\FCostaGestorPDV" "DisplayName" "${APP_NOME}"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\FCostaGestorPDV" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\FCostaGestorPDV" "DisplayIcon" "$INSTDIR\icon.ico"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\FCostaGestorPDV" "DisplayVersion" "${APP_VERSAO}"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\FCostaGestorPDV" "Publisher" "FCosta Gestor"
  WriteRegDWORD HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\FCostaGestorPDV" "NoModify" 1
  WriteRegDWORD HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\FCostaGestorPDV" "NoRepair" 1
SectionEnd

Section "Uninstall"
  Delete "$DESKTOP\FCosta Gestor PDV.lnk"
  Delete "$SMPROGRAMS\FCosta Gestor PDV\FCosta Gestor PDV.lnk"
  Delete "$SMPROGRAMS\FCosta Gestor PDV\Desinstalar.lnk"
  RMDir "$SMPROGRAMS\FCosta Gestor PDV"
  Delete "$INSTDIR\fcosta-gestor.html"
  Delete "$INSTDIR\icon.ico"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\FCostaGestorPDV"
  DeleteRegKey HKLM "Software\FCosta Gestor PDV"
SectionEnd
