import os
import webbrowser
import subprocess
from datetime import datetime

import pyttsx3
import requests
import speech_recognition as sr

BACKEND_URL = "http://127.0.0.1:8000/update"

# Jarvis UI control
website_process = None
CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
WEBSITE_URL = "http://localhost:5173"

recognizer = sr.Recognizer()
active = False


def update_backend(data):
    try:
        r = requests.post(BACKEND_URL, json=data, timeout=2)
        print("Update backend:", r.status_code, data)
    except Exception as e:
        print("Backend update failed:", e)


def speak(text):
    global active
    print("Jarvis:", text)

    update_backend({
        "lastJarvisResponse": text,
        "isSpeaking": True,
        "status": "online" if active else "offline"
    })

    engine = pyttsx3.init()
    voices = engine.getProperty("voices")

    engine.setProperty("voice", voices[1].id if len(voices) > 1 else voices[0].id)
    engine.setProperty("rate", 160)
    engine.setProperty("volume", 1.0)

    engine.say(text)
    engine.runAndWait()
    engine.stop()

    update_backend({
        "isSpeaking": False,
        "status": "online" if active else "offline"
    })


def get_greeting():
    hour = datetime.now().hour
    if hour < 12:
        return "good morning"
    elif hour < 18:
        return "good afternoon"
    return "good evening"


def normalize_command(command):
    command = command.lower().strip()
    command = command.replace("visual studio code", "vs code")
    command = command.replace("close v s code", "close vs code")
    command = command.replace("open v s code", "open vs code")
    command = command.replace("close file explorer", "close explorer")
    command = command.replace("open file explorer", "open explorer")
    return command


def kill_process(process_names, spoken_name):
    success = False
    for process_name in process_names:
        result = os.system(f'taskkill /IM "{process_name}" /F >nul 2>&1')
        if result == 0:
            success = True

    if success:
        speak(f"Closing {spoken_name}")
    else:
        speak(f"{spoken_name} is not open")


def open_jarvis_ui():
    global website_process

    if website_process and website_process.poll() is None:
        speak("Interface already active")
        return

    try:
        website_process = subprocess.Popen(
            [CHROME_PATH, "--app=" + WEBSITE_URL],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL
        )
        speak("Opening Jarvis interface")
    except Exception as e:
        print("Error opening UI:", e)
        speak("Failed to open interface")


def close_jarvis_ui():
    global website_process

    if website_process and website_process.poll() is None:
        website_process.terminate()
        website_process = None
        speak("Closing Jarvis interface")
    else:
        speak("Interface is not open")


def handle_command(command):
    global active

    command = normalize_command(command)

    # Wake up + open UI
    if "jarvis wake up" in command or "jarvis wake up buddy" in command:
        active = True
        update_backend({"status": "online"})
        open_jarvis_ui()
        speak(f"All systems online {get_greeting()} how can I assist you")
        return

    if not active:
        return

    # Go offline + close UI
    if "jarvis go offline" in command or "stop jarvis" in command or "go to sleep" in command:
        speak("Going offline")
        close_jarvis_ui()
        active = False
        update_backend({
            "status": "offline",
            "isListening": False,
            "isSpeaking": False,
            "voiceLevel": 0
        })
        return

    # Time / date
    if "time" in command:
        speak(f"The time is {datetime.now().strftime('%I:%M %p')}")

    elif "date" in command:
        speak(f"Today's date is {datetime.now().strftime('%d %B %Y')}")

    # Web
    elif "youtube" in command:
        speak("Opening YouTube")
        webbrowser.open("https://youtube.com")

    elif "google" in command and "search" not in command:
        speak("Opening Google")
        webbrowser.open("https://google.com")

    elif "gmail" in command:
        speak("Opening Gmail")
        webbrowser.open("https://mail.google.com")

    elif "github" in command:
        speak("Opening GitHub")
        webbrowser.open("https://github.com")

    elif "search" in command:
        query = command.replace("search", "", 1).strip()
        if query:
            speak(f"Searching for {query}")
            webbrowser.open(f"https://www.google.com/search?q={query}")
        else:
            speak("Please say what you want me to search")

    # Open apps
    elif "open chrome" in command:
        speak("Launching Chrome")
        os.system("start chrome")

    elif "open edge" in command:
        speak("Launching Edge")
        os.system("start msedge")

    elif "open vs code" in command:
        speak("Opening Visual Studio Code")
        os.system("code")

    elif "open notepad" in command:
        speak("Opening Notepad")
        os.system("notepad")

    elif "open calculator" in command:
        speak("Opening Calculator")
        os.system("calc")

    elif "open explorer" in command:
        speak("Opening File Explorer")
        os.system("explorer")

    elif "open camera" in command:
        speak("Opening Camera")
        os.system("start microsoft.windows.camera:")

    # Close apps
    elif "close chrome" in command:
        kill_process(["chrome.exe"], "Chrome")

    elif "close edge" in command:
        kill_process(["msedge.exe"], "Edge")

    elif "close vs code" in command:
        kill_process(["Code.exe"], "Visual Studio Code")

    elif "close notepad" in command:
        kill_process(["notepad.exe"], "Notepad")

    elif "close calculator" in command:
        kill_process(["CalculatorApp.exe", "calc.exe"], "Calculator")

    elif "close explorer" in command:
        kill_process(["explorer.exe"], "File Explorer")

    elif "close camera" in command:
        kill_process(["WindowsCamera.exe", "Camera.exe"], "Camera")

    # System
    elif "lock screen" in command:
        speak("Locking your system")
        os.system("rundll32.exe user32.dll,LockWorkStation")

    elif "shutdown" in command:
        speak("Shutting down system")
        os.system("shutdown /s /t 5")

    elif "restart" in command:
        speak("Restarting system")
        os.system("shutdown /r /t 5")

    # Small responses
    elif "who are you" in command:
        speak("I am Jarvis your personal assistant")

    elif "how are you" in command:
        speak("I am functioning perfectly")

    elif "thank you" in command:
        speak("You're welcome")

    else:
        speak("I did not understand the command")


with sr.Microphone() as source:
    recognizer.adjust_for_ambient_noise(source, duration=1)
    print("Jarvis is listening...")

    update_backend({
        "status": "offline",
        "lastUserCommand": "",
        "lastJarvisResponse": "",
        "isListening": False,
        "isSpeaking": False,
        "voiceLevel": 0
    })

    while True:
        try:
            update_backend({
                "status": "listening" if active else "offline",
                "isListening": True
            })

            audio = recognizer.listen(source, timeout=5, phrase_time_limit=6)

            # Simple voice intensity estimate
            raw_data = audio.get_raw_data()
            voice_level = min(len(raw_data) / 50000, 1.0)

            update_backend({
                "voiceLevel": voice_level
            })

            command = recognizer.recognize_google(audio).lower().strip()

            update_backend({
                "status": "online" if active else "offline",
                "isListening": False,
                "lastUserCommand": command,
                "voiceLevel": voice_level
            })

            print("You said:", command)
            handle_command(command)

            update_backend({
                "voiceLevel": 0
            })

        except sr.UnknownValueError:
            update_backend({
                "isListening": False,
                "status": "online" if active else "offline",
                "voiceLevel": 0
            })
            print("Could not understand audio")

        except sr.WaitTimeoutError:
            update_backend({
                "isListening": False,
                "status": "online" if active else "offline",
                "voiceLevel": 0
            })
            continue

        except sr.RequestError:
            update_backend({
                "isListening": False,
                "status": "online" if active else "offline",
                "voiceLevel": 0
            })
            speak("Network issue detected")

        except Exception as e:
            update_backend({
                "isListening": False,
                "status": "online" if active else "offline",
                "voiceLevel": 0
            })
            print("Error:", e)