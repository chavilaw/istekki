# Istekki PDF Form Extractor

A Go application that can extract filled form fields from a tagged PDF (AcroForm) and output them as JSON, then generate human-readable reports from that JSON. The application can run in both server mode (with a web interface) and CLI mode.

---

## 🚀 Features

- **Web Interface** for easy PDF upload and processing
- **Extract** all AcroForm fields (field names and values) from a PDF
- **Serialize** extracted data into a prettified JSON file
- **Report** JSON contents as human-readable sentences
- Skips empty or reset fields automatically

---

## 📋 Prerequisites

- Go 1.24 or later
- Git (to clone the repository)
- Internet access to fetch dependencies
- **UniPDF** (for robust PDF parsing)
    - A free evaluation license is sufficient for extraction, but you may acquire a commercial license for production use.

---

## ⚙️ Installation

1. **Clone the repository**
    ```bash
    git clone https://gitea.kood.tech/iidapuomila/istekki.git
    cd istekki
    ```
    
2. **Initialize Go modules**
    ```bash
    go mod tidy
    ```
    
3. **Fetch UniPDF**
    ```bash
    go get github.com/unidoc/unipdf/v3@latest
    ```
    
4. **(Optional) Set UniPDF license** If you have a UniPDF license key, set it in `extract.go`:
    ```go
    import "github.com/unidoc/unipdf/v3/common/license"
    
    func init() {
        err := license.SetMeteredKey("YOUR_LICENSE_KEY_HERE")
        if err != nil {
            panic(err)
        }
    }
    ```

---

## 💻 Usage

### Server Mode

To start the web server:

```bash
go run . -mode server
```

The server will be available at http://localhost:8081. You can then:
- Access the web interface at **http://localhost:8081/main.html** (or http://localhost:8081 will redirect to the landing page)
- Upload PDFs through the interface
- View the extracted data and reports

### CLI Mode

#### Build
To compile the binary:
```bash
go build -o istekki
```

#### Extract to JSON
Extract all non-empty form fields from a PDF into a JSON file:
```bash
./istekki -mode cli -cmd extract -in sample.pdf -out data.json
```

#### Generate Report
Read a previously generated JSON file and print a report:
```bash
./istekki -mode cli -cmd report -in data.json
```

---

## 🔍 Example

```bash
# Extract fields
go run . -mode cli -cmd extract -in sample.pdf -out data.json
# Output:
# Opening PDF: sample.pdf
# Found form fields
# Wrote JSON to data.json

# Generate report
go run . -mode cli -cmd report -in data.json
# Output:
# Asiantuntija Reetta Rötvänen on selvittänyt opiskelija/oppilas Matti Meikäläinen tuen tarpeen erityisin opetusjärjestelyin 10.06.2025.
#
# Reetta Rötvänen kirjaa, että on vahvistanut lääkärin/psykologin selvitykset / tutkimukset terveydentilasta on tehty tuen järjestämiseksi erityisin opetusjärjestelyin.
#
# Selvitys on voimassa 10.06.2025 - 10.06.2026 välisenä aikana.
```

---

## 📂 Project Layout

```
istekki/
├── go.mod
├── go.sum
├── README.md
├── main.go         # CLI entrypoint
├── extract.go      # PDF → JSON extraction logic
├── writejson.go    # JSON serialization
├── readjson.go     # JSON parsing & reporting
└── sample.pdf      # Example PDF form
```

---

## 🛠 Troubleshooting

- **Empty JSON**: Ensure your PDF uses AcroForm fields, not plain text.
- **License errors**: Extraction does not require a license, but text-extractor features do. Use form field extraction.
- **Dependency issues**: Run `go mod tidy` and `go get github.com/unidoc/unipdf/v3@latest`.
- **Server issues**: Make sure port 8081 is not being used by another application.

---

## 📄 License

MIT License © Iida, Tuukka, Chavilah (kood/sisu)