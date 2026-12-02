# Local Installation & Setup

---

## 1. Prerequisites

- **Node.js** 20+ & `npm`
- **Python** 3.11+ & `pip` / `venv`
- **PostgreSQL** 15+ (or Docker Desktop)
- **Arduino IDE** or **PlatformIO** (for ESP32 firmware)

---

## 2. Backend Setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env        # Configure DATABASE_URL, JWT_SECRET, AI_API_KEY
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

---

## 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local  # Configure VITE_API_URL / NEXT_PUBLIC_API_URL
npm run dev
```

---

## 4. ESP32 Firmware Setup

1. Open `firmware/co2_esp32` or `firmware/teg_esp32` in Arduino IDE / PlatformIO.
2. Copy `secrets.example.h` to `secrets.h` and fill in Wi-Fi SSID, password, backend URL, and `X-Device-Token`.
3. Install required sensor libraries (`MAX6675`, `Adafruit INA219`, `OneWire`, `DallasTemperature`, `MHZ19`).
4. Flash over USB and verify serial monitor output at `115200` baud.
