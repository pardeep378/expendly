# Expense Tracker

A simple Flask web app for tracking expenses.

## Requirements

- Python 3.8+

## Running locally

From the project folder:

```bash
# 1. Create a virtual environment (first time only)
python3 -m venv venv

# 2. Activate it
source venv/bin/activate

# 3. Install dependencies (first time only)
pip install -r requirements.txt

# 4. Run the app
python app.py
```

Then open http://localhost:5001 in your browser.

After the first setup, you only need steps 2 and 4 each time:

```bash
source venv/bin/activate
python app.py
```

Stop the server with `Ctrl+C`.

## Notes

- The app runs on port **5001** (configured in `app.py`). If the port is in use, close whatever is using it or change the `port=5001` value in `app.py`.
- Debug mode is on, so the server auto-reloads when you edit files.

- Testing Push
