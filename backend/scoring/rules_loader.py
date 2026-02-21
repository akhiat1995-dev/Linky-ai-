import json

def load_rules(section: str):
    with open(f"reference/rules/{section}.json") as f:
        return json.load(f)
