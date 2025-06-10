package main

import (
	"encoding/json"
	"os"
)

// WriteJSON writes the map to a prettified JSON file.
func WriteJSON(data map[string]string, outPath string) error {
	f, err := os.Create(outPath)
	if err != nil {
		return err
	}
	defer f.Close()

	enc := json.NewEncoder(f)
	enc.SetIndent("", "  ")
	return enc.Encode(data)
}
