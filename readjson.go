package main

import (
	"encoding/json"
	"fmt"
	"io"
	"os"
)

// ReadJSON reads the JSON file back into a map.
func ReadJSON(path string) (map[string]string, error) {
	f, err := os.Open(path)
	if err != nil {
		return nil, err
	}
	defer f.Close()

	var data map[string]string
	dec := json.NewDecoder(f)
	if err := dec.Decode(&data); err != nil && err != io.EOF {
		return nil, err
	}
	return data, nil
}

// PrintReport formats and prints each entry.
func PrintReport(data map[string]string) {
	for key, val := range data {
		fmt.Printf("Person’s %s is %s\n", key, val)
	}
}
