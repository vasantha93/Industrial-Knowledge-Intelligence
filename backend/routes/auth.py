from flask import Blueprint, request, jsonify

auth_bp = Blueprint("auth",__name__)

@auth_bp.route("/login",methods=["POST"])
def login():

    data=request.json

    email=data.get("email")
    password=data.get("password")

    if email=="admin@iki.com" and password=="admin123":

        return jsonify({
            "success":True,
            "message":"Login Successful"
        })

    return jsonify({
        "success":False,
        "message":"Invalid Credentials"
    }),401