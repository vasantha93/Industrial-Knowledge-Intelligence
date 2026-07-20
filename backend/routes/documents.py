from flask import Blueprint, jsonify, request
import os

documents_bp = Blueprint("documents", __name__)

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

documents = [
    {
        "id": 1,
        "name": "Boiler_Manual.pdf",
        "size": "3.4 MB",
        "uploaded": "Today",
        "type": "PDF"
    },
    {
        "id": 2,
        "name": "Safety_SOP.pdf",
        "size": "1.2 MB",
        "uploaded": "Yesterday",
        "type": "PDF"
    },
    {
        "id": 3,
        "name": "PLC_Guide.pdf",
        "size": "5.8 MB",
        "uploaded": "2 days ago",
        "type": "PDF"
    },
    {
        "id": 4,
        "name": "Maintenance_Report.docx",
        "size": "2.5 MB",
        "uploaded": "Last week",
        "type": "DOCX"
    }
]


@documents_bp.route("/documents", methods=["GET"])
def get_documents():
    return jsonify(documents)


@documents_bp.route("/upload", methods=["POST"])
def upload_document():

    if "file" not in request.files:
        return jsonify({"success": False, "message": "No file uploaded"}), 400

    file = request.files["file"]

    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    extension = file.filename.split(".")[-1].upper()

    documents.append({
        "id": len(documents) + 1,
        "name": file.filename,
        "size": f"{round(os.path.getsize(filepath)/1024,1)} KB",
        "uploaded": "Just Now",
        "type": extension
    })

    return jsonify({
        "success": True,
        "message": "File Uploaded Successfully"
    })