# Slider — AI Presentation Builder

Slider is an AI-powered presentation builder that transforms user prompts into structured, editable PowerPoint presentations or downloadable pdf using Gemini AI.

## Features

- **AI Generation:** Generate presentations from a topic, audience, and preferred tone.
- **Slide Editing:** Edit titles, subtitles, and content directly in the workspace.
- **Multiple Layouts:** Supports Cover, Content, Cards, Comparison, Quote, and Conclusion layouts.
- **Customization:** Change presentation themes and format slide content.
- **Autosave:** Automatically saves edits locally and restores them after refresh.
- **PPTX Export:** Export presentations as PowerPoint files.
- **PDF Download:** Export presentation in pdf format.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Python, FastAPI, Pydantic |
| AI | Google Gemini API |
| Presentation Export | python-pptx |
| Pdf Export | jsPDF|
| Storage | Browser LocalStorage |

## Project Structure

```text
Slider/
├── backend/
│   ├── app/
│   └── requirements.txt
├── frontend/
│   ├── src/
│   └── package.json
└── README.md
```


## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd Slider
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment:

```bash
# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file in the backend directory:

```env
GEMINI_API_KEY=your_api_key_here
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite.

## Environment Variables

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API key |

## Future Improvements

- Cloud-based presentation storage.
- User authentication and presentation management.
- Additional slide layouts and customization options.

---

**Built with React, FastAPI, Python, and Gemini AI.**
