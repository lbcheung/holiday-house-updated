from flask import Flask, render_template, request, redirect, url_for, flash
import json
import os
from datetime import datetime, timedelta, timezone

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'default-super-secret-key')

DATA_FILE = 'submissions.json'

BOOKING_START = "2026-03-03"
BOOKING_END = "2026-04-30"
# Deadline: Feb 12, 2026 23:59 GMT+8
DEADLINE = datetime(2026, 2, 12, 23, 59, 59, tzinfo=timezone(timedelta(hours=8)))

LOCATIONS = [
    {
        "id": "bungalow", 
        "name": "Bungalow", 
        "price": "$1200/ 2 nights",
        "short": "Bung.",
        "desc": "8 houses, approx. 8 people each. Spacious and premium.",
        "long_desc": "Located at Cheung Sha, Lantau Island. 8 different holiday houses (Butterfly Crest, Beach Cottage, and Nos. 1-6). Sizes vary from 1,180 to 2,206 sq. ft. Features: 3-4 bedrooms, living room, dining room, kitchen, WiFi, TV/DVD, baby cot, and BBQ stove.",
        "img": "bungalow.jpg"
    },
    {
        "id": "macau", 
        "name": "Macau", 
        "price": "Free",
        "short": "Maca.",
        "desc": "5 houses, approx. 8 people each. Great value but requires travel.",
        "long_desc": "5 different holiday apartments located on the main island and Coloane near the beach. Sizes vary from 1,180 to 2,206 sq. ft. Features: living room, dining room, 3 bedrooms, kitchen, TV/DVD, and WiFi.",
        "img": "macau.jpg"
    },
    {
        "id": "villa", 
        "name": "Villa", 
        "price": "$640/ 2 nights",
        "short": "Vill.",
        "desc": "11 houses total. Note: Only 2 units are large (3 bedrooms for 8 people).",
        "long_desc": "A premium villa option with 11 units. Note that only 2 units are the larger 3-bedroom variety suitable for 8 people. Ideal for a quiet getaway.",
        "img": "villa.jpg"
    }
]

NAMES = ['Benny', 'Michael', 'Cath', 'Sabina', 'Kingston', 'Kelvin']

def load_submissions():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r', encoding='utf-8') as f:
            try:
                return json.load(f)
            except json.JSONDecodeError:
                return []
    return []

def save_submission(data):
    submissions = load_submissions()
    submissions = [s for s in submissions if s['name'].lower() != data['name'].lower()]
    submissions.append(data)
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(submissions, f, indent=4, ensure_ascii=False)

def delete_submission_by_name(name):
    submissions = load_submissions()
    submissions = [s for s in submissions if s['name'].lower() != name.lower()]
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(submissions, f, indent=4, ensure_ascii=False)

def get_submission_by_name(name):
    submissions = load_submissions()
    for s in submissions:
        if s['name'].lower() == name.lower():
            return s
    return None

def get_weekend_blocks(start_str, end_str):
    start_date = datetime.strptime(start_str, '%Y-%m-%d')
    end_date = datetime.strptime(end_str, '%Y-%m-%d')
    blocks = []
    current = start_date
    while current <= end_date:
        if current.weekday() == 4: # Friday
            checkout = current + timedelta(days=2) # Sunday
            if checkout <= end_date + timedelta(days=1): 
                start_fmt = current.strftime("%d-%b")
                end_fmt = checkout.strftime("%d-%b")
                blocks.append({
                    "id": current.strftime("%Y-%m-%d"),
                    "short_label": f"{start_fmt} - {end_fmt}",
                    "label": f"{start_fmt} to {end_fmt} (Fri-Sun)",
                    "days": [current.day, current.day+1, current.day+2], 
                    "month": current.month
                })
        current += timedelta(days=1)
    return blocks

def calculate_stats(submissions, blocks):
    date_stats = {b['id']: {'1':0, '2':0, '3':0, 'ok':0, 'score':0} for b in blocks}
    loc_stats = {l['id']: {'1':0, '2':0, '3':0, 'score':0} for l in LOCATIONS}
    
    W_DATE = {'1': 7, '2': 4, '3': 2, 'ok': 1}
    W_LOC = {'1': 7, '2': 4, '3': 2}
    
    for sub in submissions:
        for date_id, rank in sub.get('date_prefs', {}).items():
            if date_id in date_stats and rank in date_stats[date_id]:
                date_stats[date_id][rank] += 1
                date_stats[date_id]['score'] += W_DATE[rank]
        
        for loc_id, rank in sub.get('loc_prefs', {}).items():
            if loc_id in loc_stats and rank in loc_stats[loc_id]:
                loc_stats[loc_id][rank] += 1
                loc_stats[loc_id]['score'] += W_LOC[rank]
    
    combinations = []
    for b in blocks:
        d_score = date_stats[b['id']]['score']
        for l in LOCATIONS:
            l_score = loc_stats[l['id']]['score']
            total_score = d_score + l_score
            if total_score > 0:
                combinations.append({
                    'date': b['short_label'],
                    'loc': l['name'],
                    'score': round(total_score, 1),
                    'breakdown': f"({d_score} + {l_score})"
                })
    combinations.sort(key=lambda x: x['score'], reverse=True)
                     
    return date_stats, loc_stats, combinations

@app.route('/', methods=['GET', 'POST'])
def index():
    blocks = get_weekend_blocks(BOOKING_START, BOOKING_END)
    submissions = load_submissions()
    
    edit_user = request.args.get('edit_user')
    form_data = None
    if edit_user:
        form_data = get_submission_by_name(edit_user)
        if form_data:
            flash(f"Welcome back, {edit_user}! You are editing your existing submission.", 'info')

    submitted_names = [s['name'] for s in submissions]
    
    # Check Deadline
    now = datetime.now(timezone(timedelta(hours=8)))
    is_closed = now > DEADLINE

    if request.method == 'POST':
        if is_closed:
            flash("Sorry, the submission deadline has passed.", 'error')
            return redirect(url_for('index'))
        name = request.form.get('name')
        if not name:
            flash("Name is required.", 'error')
            return redirect(url_for('index'))
            
        date_prefs = {}
        for block in blocks:
            val = request.form.get(f"date_{block['id']}")
            if val and val != 'no':
                date_prefs[block['id']] = val
                
        loc_prefs = {}
        for loc in LOCATIONS:
            val = request.form.get(f"loc_{loc['id']}")
            if val and val != 'no':
                loc_prefs[loc['id']] = val

        def validate_prefs(prefs):
            ranks = [v for v in prefs.values() if v in ['1', '2', '3']]
            return len(ranks) == len(set(ranks))

        if not validate_prefs(date_prefs) or not validate_prefs(loc_prefs):
            flash("Error: Duplicate rank choices (1st/2nd/3rd) are not allowed.", 'error')
            return redirect(url_for('index'))

        submission = {
            'name': name,
            'timestamp': datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            'date_prefs': date_prefs,
            'loc_prefs': loc_prefs
        }
        
        save_submission(submission)
        # Success Flash triggers the redirect JS in template
        flash(f"Preferences saved for {name}! Redirecting...", 'success')
        return redirect(url_for('index'))

    date_stats, loc_stats, _ = calculate_stats(submissions, blocks)
    for block in blocks:
        block['stats'] = date_stats.get(block['id'])
    for loc in LOCATIONS:
        loc['stats'] = loc_stats.get(loc['id'])

    return render_template('index.html', 
                           blocks=blocks, 
                           locations=LOCATIONS, 
                           names=NAMES, 
                           submitted_names=submitted_names,
                           form_data=form_data,
                           is_closed=is_closed)

@app.route('/get_submission/<name>')
def get_submission(name):
    sub = get_submission_by_name(name)
    if sub:
        return json.dumps(sub)
    return '{}'

@app.route('/admin')
def admin():
    submissions = load_submissions()
    blocks = get_weekend_blocks(BOOKING_START, BOOKING_END)
    
    date_stats, loc_stats, combinations = calculate_stats(submissions, blocks)
    for block in blocks:
        block['stats'] = date_stats.get(block['id'])
        
    return render_template('admin.html', 
                           submissions=submissions, 
                           blocks=blocks, 
                           locations=LOCATIONS,
                           combinations=combinations[:10])

@app.route('/delete/<name>')
def delete(name):
    delete_submission_by_name(name)
    flash(f"Deleted submission for {name}", 'success')
    return redirect(url_for('admin'))

@app.route('/tax-calculations')
def tax_calculations():
    return render_template('tax-calculations.html')

if __name__ == '__main__':
    app.run(debug=True)
