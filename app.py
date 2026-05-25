from flask import Flask, request, jsonify
from flask_cors import CORS
import subprocess
import os

app = Flask(__name__)
# Enable CORS so your index.html frontend can securely talk to this backend
CORS(app)

# Path to your compiled C++ executable binary
CPP_ENGINE_PATH = "./engine"

@app.route('/api/order', methods=['POST'])
def process_order():
    try:
        # 1. Receive transaction data from the frontend
        data = request.get_json() or {}
        item_name = data.get('item', 'General Construction Order')
        amount = data.get('amount', 0.0)
        
        print(f"[Backend] Received checkout request for: {item_name} worth KES {amount}")

        # 2. Integrate with C++: Pass the amount as a command-line argument
        # Check if the compiled engine exists first
        if not os.path.exists(CPP_ENGINE_PATH):
            # Fallback message if C++ isn't compiled yet to prevent a hard crash
            engine_output = f"C++ Engine binary not found at {CPP_ENGINE_PATH}. Please compile main.cpp."
            print(f"[Warning] {engine_output}")
        else:
            # Execute compiled C++ code: e.g., "./engine 5000"
            result = subprocess.run(
                [CPP_ENGINE_PATH, str(amount)],
                capture_output=True,
                text=True,
                check=True
            )
            engine_output = result.stdout.strip()

        # 3. Respond back to the web frontend
        return jsonify({
            "status": "success",
            "message": f"Order for '{item_name}' captured securely at Uriri Main Office.",
            "engine_log": engine_output
        }), 200

    except subprocess.CalledProcessError as e:
        print(f"[Error] C++ Engine failed execution: {e.stderr}")
        return jsonify({
            "status": "error",
            "message": "Internal calculation engine failure.",
            "error": e.stderr
        }), 500
    except Exception as e:
        print(f"[Error] System exception: {str(e)}")
        return jsonify({
            "status": "error",
            "message": "Failed to process transaction."
        }), 500

if __name__ == '__main__':
    # Run the server on port 5000 (matches your script.js fetch target)
    print("🚀 Yuba Stores Backend active at http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)