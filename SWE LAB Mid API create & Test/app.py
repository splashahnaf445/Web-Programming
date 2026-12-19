from http.server import BaseHTTPRequestHandler, HTTPServer
import json
from urllib.parse import urlparse, parse_qs

DATABASE_FILE = "db.json"
API_KEY = "abc123xyz"
FIELDS = ["id", "name", "category", "price", "stocks"]


def load_database():
    with open(DATABASE_FILE, "r") as file:
        return json.load(file)


def save_database(data):
    with open(DATABASE_FILE, "w") as file:
        json.dump(data, file, indent=4)


class SimpleAPI(BaseHTTPRequestHandler):

    # ---------- helpers ----------
    def check_api_key(self):
        return self.headers.get("X-API-Key") == API_KEY

    def send_json(self, status, data):
        response = json.dumps(data).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(response)))
        self.end_headers()
        self.wfile.write(response)

    def send_error_json(self, status, message):
        self.send_json(status, {"success": False, "error": message})

    def read_json_body(self):
        """Return parsed JSON, or None if the body is missing or invalid."""
        try:
            length = int(self.headers.get("Content-Length", 0))
            return json.loads(self.rfile.read(length))
        except (ValueError, json.JSONDecodeError):
            return None

    def get_id_param(self, params):
        """Return (id, error_message). id is an int or None."""
        value = params.get("id", [None])[0]
        if value is None:
            return None, None
        if not value.isdigit():
            return None, "id must be a number"
        return int(value), None

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/products/":
            return self.send_error_json(404, "Route not found")

        if not self.check_api_key():
            return self.send_error_json(401, "Unauthorized")

        data = self.read_json_body()
        if data is None:
            return self.send_error_json(400, "Valid JSON body required")

        missing = [f for f in FIELDS if f not in data]
        if missing:
            return self.send_error_json(400, f"Missing fields: {', '.join(missing)}")

        database = load_database()
        products = database["products"]

        if any(s["id"] == data["id"] for s in products):
            return self.send_error_json(409, "Product with this id already exists")

        Product = {field: data[field] for field in FIELDS}
        products.append(Product)
        save_database(database)

        self.send_json(201, {"success": True, "data": Product})





    def do_GET(self):
        parsed = urlparse(self.path)
        params = parse_qs(parsed.query)

        if parsed.path != "/api/products/":
            return self.send_error_json(404, "Route not found")

        if not self.check_api_key():
            return self.send_error_json(401, "Unauthorized")

        id, error = self.get_id_param(params)
        if error:
            return self.send_error_json(400, error)

        products = load_database()["products"]

        if id is not None:
            for p in products:
                if p["id"] == id:
                    return self.send_json(200, {"success": True, "data": p})
            return self.send_error_json(404, "Product not found")

        self.send_json(200, {"success": True, "data": products})





    def update_product(self, partial):
        parsed = urlparse(self.path)
        params = parse_qs(parsed.query)

        if parsed.path != "/api/products/":
            return self.send_error_json(404, "Route not found")

        if not self.check_api_key():
            return self.send_error_json(401, "Unauthorized")

        id, error = self.get_id_param(params)
        if error:
            return self.send_error_json(400, error)
        if id is None:
            return self.send_error_json(400, "id query parameter is required")

        data = self.read_json_body()
        if data is None:
            return self.send_error_json(400, "Valid JSON body required")

        # PUT = full update: every field (except id) must be sent
        if not partial:
            missing = [f for f in FIELDS if f != "id" and f not in data]
            if missing:
                return self.send_error_json(400, f"Missing fields: {', '.join(missing)}")

        database = load_database()
        for p in database["products"]:
            if p["id"] == id:
                for field in FIELDS:
                    if field != "id" and field in data:   # id cannot be changed
                        p[field] = data[field]
                save_database(database)
                return self.send_json(200, {"success": True, "data": p})

        self.send_error_json(404, "Product not found")

    def do_PUT(self):
        self.update_product(partial=False)

    def do_PATCH(self):
        self.update_product(partial=True)









    def do_DELETE(self):
        parsed = urlparse(self.path)
        params = parse_qs(parsed.query)

        if parsed.path != "/api/products/":
            return self.send_error_json(404, "Route not found")

        if not self.check_api_key():
            return self.send_error_json(401, "Unauthorized")

        id, error = self.get_id_param(params)
        if error:
            return self.send_error_json(400, error)
        if id is None:
            return self.send_error_json(400, "id query parameter is required")

        database = load_database()
        p = database["products"]

        for pr in p:
            if pr["id"] == id:
                p.remove(pr)
                save_database(database)
                return self.send_json(200, {"success": True, "message": "product deleted successfully"})

        self.send_error_json(404, "Product not found")


server = HTTPServer(("127.0.0.1", 5000), SimpleAPI)
print("Server running on http://127.0.0.1:5000")
server.serve_forever()
