import http.server
import socketserver
import webbrowser
import os
from pathlib import Path

PORT = 8080  # ПОРТ ЗМІНЕНО

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Додавання заголовків для запобігання кешуванню браузера
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

def main():
    """Запуск локального веб-сервера"""
    
    # Перевірка наявності index.html
    if not Path("index.html").exists():
        print("❌ Файл index.html не знайдено!")
        print("Переконайтеся, що ви запускаєте сервер з правильної директорії.")
        return
    
    # Створення сервера
    try:
        with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
            print(f"🚀 Сервер запущено на http://localhost:{PORT}")
            print(f"📂 Обслуговується директорія: {os.getcwd()}")
            print("🌐 Відкриваю браузер...")
            print("⏹️  Для зупинки натисніть Ctrl+C")
            
            # Автоматично відкриваємо браузер
            webbrowser.open(f"http://localhost:{PORT}/index.html")
            
            # Запуск сервера
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n⏹️  Сервер зупинено")
    except OSError as e:
        if e.errno == 48:  # Address already in use
            print(f"❌ Порт {PORT} вже використовується!")
            print("Спробуйте закрити інші додатки або змінити порт.")
        else:
            print(f"❌ Помилка запуску сервера: {e}")

if __name__ == "__main__":
    main()