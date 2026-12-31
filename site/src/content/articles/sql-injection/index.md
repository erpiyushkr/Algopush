---
heading: "What is SQL injection and how do you prevent it?"
title: "What Is SQL Injection? How to Prevent It | Algopush"
description: "SQL injection explained with a safe demo you can run: why joining text into a query is dangerous, and how parameters prevent the attack."
group: "Security"
keywords: ["what is sql injection attack and how to prevent it", "sql injection", "prepared statement", "parameterized query", "web security", "input validation"]
about: "SQL injection"
quick:
  what: "An attack in which a visitor types a piece of SQL into a form, and the program runs it as a part of its own query."
  how: "It works when a program builds a query by joining text. To prevent it, send the query and the values separately. This is called a parameterized query or prepared statement."
  idea: "Values must never become code."
facts: [["Main defence", "parameters"], ["Second defence", "few rights"]]
lesson: "The same input, two different programs"
faq:
  - {q: "Is it enough to remove quotation marks from the input?", a: "No. Some attacks need no quotation mark, for example in number fields. It also damages real names such as O'Brien. Use parameters instead."}
  - {q: "Does an ORM protect me?", a: "Mostly, because it uses parameters inside. The danger returns when you write raw queries by joining text."}
  - {q: "Can table or column names be parameters?", a: "No, only values can. If a user may choose a column for sorting, compare the choice with a fixed list of allowed names."}
  - {q: "What can an attacker do with SQL injection?", a: "Depending on the rights of the program: read private data, log in without a password, change or delete data."}
related: ["diffie-hellman-key-exchange", "token-bucket-leaky-bucket", "python-program-prime-numbers-1-to-100"]
sources: [["OWASP: SQL Injection Prevention Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"], ["Python documentation: sqlite3, how to use placeholders", "https://docs.python.org/3/library/sqlite3.html"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## A form that says too much

A website has a search field for user names. The program takes the text and builds a query:

```py
query = "SELECT name FROM users WHERE name = '" + text + "'"
```

If the visitor types `asha`, the database receives:

```
SELECT name FROM users WHERE name = 'asha'
```

This is what the programmer had in mind. Now a visitor types `' OR '1'='1`. The database receives:

```
SELECT name FROM users WHERE name = '' OR '1'='1'
```

The quotation mark in the input has closed the text too early. The rest is now SQL. The condition `'1'='1'` is true for every row, so the program returns all users.

The database did nothing wrong. It cannot know which part came from the programmer and which from the visitor.

<!-- lesson -->

## The right way

Write a placeholder in the query and hand over the value separately:

```py
db.execute("SELECT name FROM users WHERE name = ?", (text,))
```

The database reads the query first and fixes its structure. After that, the value is filled in. Whatever it contains, it stays a value. The strange input is simply a name that nobody has.

Almost every language has this. Only the placeholder looks different:

| Language | Example |
| --- | --- |
| Python (sqlite3) | `WHERE name = ?` |
| Python (psycopg) | `WHERE name = %s` |
| Java (JDBC) | `WHERE name = ?` with `setString(1, text)` |
| PHP (PDO) | `WHERE name = :name` |

Be careful with `%s`. As a placeholder of the database library it is safe. As Python text formatting with `%` or an f-string it is the same mistake as above.

## More layers of protection

Parameters solve the main problem. These measures limit the damage if one place was forgotten:

- **Few rights.** The account of a search page needs to read. It does not need to delete tables.
- **Check the input.** An age is a number from 0 to 150. Refuse everything else. This is good for data quality too, but it does not replace parameters.
- **No database errors on the page.** Write them to a log. Error texts tell an attacker how the tables are built.
- **Updates.** Keep the framework and the database up to date.

## How to look for it in your own code

Search your project for places where SQL and variables meet: a `+` next to a query, an f-string that starts with SELECT, or `format`. Check each of them. Many tools for code analysis can do this automatically.

Test only systems that belong to you or for which you have written permission. Trying this on other websites is a crime in many countries.

## Common mistakes

- **Protecting only the login form.** Every input counts: search fields, addresses with `?id=5`, cookies and uploaded files.
- **Trusting data from your own database.** A name that was stored safely can still do harm later if another query joins it as text.
- **Joining lists.** For `IN (...)`, create one placeholder per value instead of joining the values.
