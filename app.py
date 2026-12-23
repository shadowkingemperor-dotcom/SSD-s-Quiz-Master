from flask import Flask, render_template, request
from flask import send_from_directory
app = Flask(__name__)    
@app.route('/googleab6556f7bb953a6a.html')
def google_verification():
    return send_from_directory(app.static_folder, 'googleab6556f7bb953a6a.html')
@app.route('/ads.txt')
def ads_txt():
    return send_from_directory(app.static_folder, 'ads.txt')
@app.route('/robots.txt')
def robots_txt():
    return send_from_directory(app.static_folder, 'robots.txt')    

questions = [
    {
        "question": "What is the capital city of Bangladesh?",
        "options": ["Dhaka","Tokyo","London"],
        "answer": "Dhaka",
        

                       
    },
    {
        "question": "What is the legal age of driving in Bangladesh?",
        "options": ["17", "16", "18"],
        "answer": "18",
    },
    {
        "question": "How many days are there in a week?",
        "options": ["7", "5", "3"],
        "answer": "7",       
    }
] 


        
@app.route("/")
def home():
    return render_template("index.html", questions=questions)

@app.route("/submit", methods=["POST"])
def submit():
    user_answers = request.json["answers"]

    score = 0

    for i, q in enumerate(questions):
        if user_answers[i].lower() == q["answer"].lower():
            score += 1

    percentage = score / len(questions) * 100

    return {
        "score": score,
        "total": len(questions),
        "percentage": round(percentage, 2)
    }


if __name__ == "__main__":
    app.run(debug=True)
