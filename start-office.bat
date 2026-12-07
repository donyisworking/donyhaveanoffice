@echo off
REM ============================================================
REM  Virtual Office (Cat Workers) - one-click start
REM  Dobel-klik file ini: server nyala + browser kebuka.
REM  Tutup jendela ini untuk mematikan server.
REM ============================================================

cd /d "%~dp0"

echo Menyalakan Virtual Office...
echo (Jangan tutup jendela hitam ini selama Anda memakai office)
echo.

REM Buka browser ke office setelah jeda singkat supaya server sempat siap.
start "" cmd /c "timeout /t 3 >nul & start http://localhost:8080/office/D0NY-4869"

REM Jalankan server di jendela ini (menahan proses tetap hidup).
REM Port 8080 dipaksa supaya alamat di atas selalu cocok.
node server.cjs 8080

echo.
echo Server berhenti. Tekan tombol apa saja untuk menutup.
pause >nul
