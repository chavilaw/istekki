package main

import (
	"fmt"
	"os"
	"strings"

	"github.com/unidoc/unipdf/v3/core"
	"github.com/unidoc/unipdf/v3/model"
)

// ExtractFields reads a PDF's AcroForm fields and returns a map of field names to values.
func ExtractFields(path string) (map[string]string, error) {
	fmt.Printf("Opening PDF: %s\n", path)
	f, err := os.Open(path)
	if err != nil {
		return nil, err
	}
	defer f.Close()

	// Create PDF reader
	reader, err := model.NewPdfReader(f)
	if err != nil {
		return nil, err
	}

	// Handle encryption if present
	isEncrypted, err := reader.IsEncrypted()
	if err != nil {
		return nil, err
	}
	if isEncrypted {
		if ok, _ := reader.Decrypt([]byte("")); !ok {
			return nil, fmt.Errorf("cannot decrypt PDF")
		}
	}

	// Access AcroForm
	acroForm := reader.AcroForm
	result := make(map[string]string)

	if acroForm != nil {
		fields := acroForm.AllFields()
		fmt.Printf("Found %d form fields\n", len(fields))
		for _, field := range fields {
			// Decode field name (always PdfObjectString)
			name := ""
			if field.T != nil {
				// field.T is *core.PdfObjectString
				name = field.T.Decoded()
			}

			// Decode field value
			val := ""
			if field.V != nil {
				switch v := field.V.(type) {
				case *core.PdfObjectString:
					val = v.Decoded()
				default:
					val = field.V.String()
				}
			}

			// Trim whitespace
			name = strings.TrimSpace(name)
			val = strings.TrimSpace(val)

			// Skip fields without name or value
			if name == "" || val == "" {
				continue
			}

			fmt.Printf("Field: %q = %q\n", name, val)
			result[name] = val
		}
	} else {
		fmt.Println("No AcroForm present in PDF")
	}

	return result, nil
}
