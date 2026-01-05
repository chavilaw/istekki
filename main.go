package main

import (
	"encoding/json"
	"flag"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
)

func main() {
	mode := flag.String("mode", "cli", "cli or server")
	cmd := flag.String("cmd", "extract", "`extract` or `report` (cli mode only)")
	in := flag.String("in", "", "input file (PDF for extract, JSON for report)")
	out := flag.String("out", "", "output JSON file (only for extract)")
	flag.Parse()

	if *mode == "server" {
		// Handle PDF upload
		http.HandleFunc("/upload", handleUpload)

		// Serve static files from the front-end directory
		fs := http.FileServer(http.Dir("front-end"))

		// Redirect root to main.html, otherwise serve static files
		http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
			if r.URL.Path == "/" {
				http.Redirect(w, r, "/main.html", http.StatusFound)
				return
			}
			fs.ServeHTTP(w, r)
		})

		fmt.Println("Server running on http://localhost:8081")
		fmt.Println("Landing page: http://localhost:8081/main.html (root redirects automatically)")
		log.Fatal(http.ListenAndServe(":8081", nil))
		return
	}

	switch *cmd {
	case "extract":
		if *in == "" || *out == "" {
			log.Fatal("extract requires -in sample.pdf -out output.json")
		}
		fields, err := ExtractFields(*in)
		if err != nil {
			log.Fatal(err)
		}
		if err := WriteJSON(fields, *out); err != nil {
			log.Fatal(err)
		}
		fmt.Println("Wrote JSON to", *out)

	case "report":
		if *in == "" {
			log.Fatal("report requires -in output.json")
		}
		data, err := ReadJSON(*in)
		if err != nil {
			log.Fatal(err)
		}
		PrintReport(data)

	default:
		log.Fatalf("unknown cmd %q", *cmd)
	}
}

func handleUpload(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}
	file, _, err := r.FormFile("pdf")
	if err != nil {
		http.Error(w, "Failed to read file", http.StatusBadRequest)
		return
	}
	defer file.Close()

	// Save the uploaded file temporarily
	tmpFile, err := os.CreateTemp("", "upload-*.pdf")
	if err != nil {
		http.Error(w, "Failed to save file", http.StatusInternalServerError)
		return
	}
	defer os.Remove(tmpFile.Name())
	io.Copy(tmpFile, file)
	tmpFile.Close()

	fields, err := ExtractFields(tmpFile.Name())
	if err != nil {
		http.Error(w, "Failed to extract fields", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(fields)
}
