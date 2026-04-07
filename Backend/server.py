from typing import Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

jarvis_state = {
    "status": "offline",
    "lastUserCommand": "",
    "lastJarvisResponse": "",
    "isListening": False,
    "isSpeaking": False,
    "voiceLevel": 0.0,
}


class StateUpdate(BaseModel):
    status: Optional[str] = None
    lastUserCommand: Optional[str] = None
    lastJarvisResponse: Optional[str] = None
    isListening: Optional[bool] = None
    isSpeaking: Optional[bool] = None
    voiceLevel: Optional[float] = None


class CommandRequest(BaseModel):
    command: str


@app.get("/status")
def get_status():
    return jarvis_state


@app.post("/update")
def update_state(payload: StateUpdate):
    data = payload.model_dump(exclude_none=True)
    jarvis_state.update(data)
    return {"success": True, "state": jarvis_state}


@app.post("/command")
def run_command(payload: CommandRequest):
    command = payload.command.lower().strip()

    jarvis_state["lastUserCommand"] = command
    jarvis_state["status"] = "online"
    jarvis_state["isListening"] = False
    jarvis_state["isSpeaking"] = False
    jarvis_state["voiceLevel"] = 0.0

    if command == "open chrome":
        jarvis_state["lastJarvisResponse"] = "Launching Chrome"
    elif command == "open vs code":
        jarvis_state["lastJarvisResponse"] = "Opening Visual Studio Code"
    elif command == "open camera":
        jarvis_state["lastJarvisResponse"] = "Opening Camera"
    elif command == "open notepad":
        jarvis_state["lastJarvisResponse"] = "Opening Notepad"
    elif command == "shutdown":
        jarvis_state["lastJarvisResponse"] = "Initiating shutdown"
    else:
        jarvis_state["lastJarvisResponse"] = f"Command received: {command}"

    return {"success": True, "response": jarvis_state["lastJarvisResponse"]}