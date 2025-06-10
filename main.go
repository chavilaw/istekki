package main

import (
	"flag"
	"fmt"
	"log"
)

func main() {
	cmd := flag.String("cmd", "extract", "`extract` or `report`")
	in := flag.String("in", "", "input file (PDF for extract, JSON for report)")
	out := flag.String("out", "", "output JSON file (only for extract)")
	flag.Parse()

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
