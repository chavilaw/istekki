# Server Setup Instructions

This project consists of a Go backend server and a frontend application. Here's how to get it running:

## Prerequisites

- Go 1.x installed on your system
- A modern web browser

## Starting the Server

1. Open a terminal in the project root directory
2. Run the following command to start the server:
   ```bash
   go run . -mode server
   ```
3. The server will start and be available at http://localhost:8081

## Features

- The server provides a web interface for uploading and processing PDF files
- Static files are served from the `front-end` directory
- PDF uploads are handled via the `/upload` endpoint

## CLI Mode

The application can also be run in CLI mode for batch processing:

```bash
# Extract fields from a PDF
go run . -mode cli -cmd extract -in input.pdf -out output.json

# Generate a report from JSON
go run . -mode cli -cmd report -in output.json
```

## Troubleshooting

If you encounter any issues:
1. Make sure you're in the correct directory
2. Verify that all Go dependencies are installed
3. Check that port 8081 is not being used by another application

# Istekki PDF Form Extractor

A simple Go CLI tool to extract filled form fields from a tagged PDF (AcroForm) and output them as JSON, then generate human-readable reports from that JSON.

---

## 🚀 Features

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
    
    go
    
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

## 💻 Usage

### Build

To compile the binary:


```bash
go build -o istekki
```

### Extract to JSON

Extract all non-empty form fields from a PDF into a JSON file:


```bash
./istekki -cmd extract -in sample.pdf -out data.json
```

- `-cmd extract`: extraction mode
- `-in`: input PDF path
- `-out`: output JSON path

### Generate Report

Read a previously generated JSON file and print a report:


```bash
./istekki -cmd report -in data.json
```

- `-cmd report`: reporting mode
- `-in`: input JSON path

---

## 🔍 Example


```bash
# Extract fields
go run . -cmd extract -in sample.pdf -out data.json
# Output:
# Opening PDF: sample.pdf
# Found 12 form fields
# Field: "Sukunimi" = "Meikäläinen"
# …
# Wrote JSON to data.json

# Generate report
go run . -cmd report -in data.json
# Person's Sukunimi is Meikäläinen
# Person's Etunimi is Matti
# …
```

---

## 🛠 Troubleshooting

- **Empty JSON**: Ensure your PDF uses AcroForm fields, not plain text.
- **License errors**: Extraction does not require a license, but text-extractor features do. Use form field extraction.
- **Dependency issues**: Run `go mod tidy` and `go get github.com/unidoc/unipdf/v3@latest`.

---

## 📄 License

MIT License © Iida, Tuukka, Chavilah (kood/sisu)