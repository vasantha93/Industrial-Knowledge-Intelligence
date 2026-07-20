from flask import Blueprint, request, jsonify

search_bp = Blueprint("search", __name__)

@search_bp.route("/search", methods=["POST"])
def search():

    data = request.json
    query = data.get("query", "").lower()

    if "boiler" in query:
        answer = "Boiler manuals recommend checking water level, pressure and safety valves before starting."

    elif "safety" in query:
        answer = "Always wear PPE, inspect equipment and follow SOP before operation."

    elif "plc" in query:
        answer = "PLC Guide contains programming, troubleshooting and maintenance instructions."

    else:
        answer = "No matching information found."

    return jsonify({
        "success": True,
        "query": query,
        "answer": answer
    })