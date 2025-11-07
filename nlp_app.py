# nlp_service/nlp_app.py
from flask import Flask, request, jsonify
import re

app = Flask(__name__)

# --- Simplified NLP Logic (Placeholder for SpaCy/NLTK) ---
def parse_command(text):
    text_lower = text.lower()

    # Intent: Add Movie
    movie_match = re.search(r"add movie (.+?) to watchlist", text_lower)
    if movie_match:
        movie_title = movie_match.group(1).strip()
        return {
            "intent": "add_movie",
            "entities": {"title": movie_title}
        }

    # Intent: Add Task/Reminder
    task_match = re.search(r"(remind me to|add task):? (.+?)( tomorrow at (\d{1,2}(:\d{2})? (am|pm)))?", text_lower)
    if task_match:
        task_description = task_match.group(2).strip()
        due_date_str = task_match.group(3) if task_match.group(3) else None
        
        # Simple date parsing (would be more robust with libraries like 'dateparser')
        due_date = None
        if due_date_str and "tomorrow" in due_date_str:
            import datetime
            tomorrow = datetime.date.today() + datetime.timedelta(days=1)
            time_match = re.search(r"at (\d{1,2}(:\d{2})? (am|pm))", due_date_str)
            if time_match:
                # This part needs real parsing, simplified for example
                # e.g., "10 am" -> datetime.datetime(tomorrow.year, tomorrow.month, tomorrow.day, 10, 0)
                due_date = f"{tomorrow.isoformat()} {time_match.group(1)}" # Placeholder string
            else:
                due_date = tomorrow.isoformat()
        
        return {
            "intent": "add_task",
            "entities": {"description": task_description, "due_date": due_date}
        }
    
    # Add more intents (e.g., "log reading Dune chapter 5", "track 30 mins meditation")
    
    return {"intent": "unknown", "entities": {}}

# --- NLP API Endpoint ---
@app.route('/parse', methods=['POST'])
def parse_text():
    data = request.json
    text = data.get('text', '')
    
    if not text:
        return jsonify({"error": "No text provided"}), 400
    
    parsed_data = parse_command(text)
    return jsonify(parsed_data)

if __name__ == '__main__':
    # For production, use a WSGI server like Gunicorn
    app.run(port=5001, debug=True)