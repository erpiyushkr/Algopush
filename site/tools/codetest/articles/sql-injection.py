E="' OR '1'='1"; assert unsafe_search("asha")==safe_search("asha")==["asha"] and unsafe_search(E)==["asha","ben","chen","dina"] and safe_search(E)==[]
db.execute("INSERT INTO users VALUES (?)",("O'Brien",)); assert safe_search("O'Brien")==["O'Brien"]
