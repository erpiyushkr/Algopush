import sqlite3

db = sqlite3.connect(":memory:")               # a small database for this demo
db.execute("CREATE TABLE users (name TEXT)")
db.executemany("INSERT INTO users VALUES (?)", [("asha",), ("ben",), ("chen",), ("dina",)])


def unsafe_search(text):
    query = "SELECT name FROM users WHERE name = '" + text + "'"      # never do this
    return [row[0] for row in db.execute(query)]


def safe_search(text):
    query = "SELECT name FROM users WHERE name = ?"
    return [row[0] for row in db.execute(query, (text,))]


for text in ("asha", "' OR '1'='1"):
    print(text)
    print("  unsafe:", unsafe_search(text))
    print("  safe:  ", safe_search(text))
# asha:          both return ['asha']
# ' OR '1'='1:   unsafe returns all four users, safe returns []
