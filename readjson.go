package main

import (
	"encoding/json"
	"fmt"
	"io"
	"os"
	"strings"
)

// ReadJSON reads the JSON file into a map[string]string.
func ReadJSON(path string) (map[string]string, error) {
	f, err := os.Open(path)
	if err != nil {
		return nil, err
	}
	defer f.Close()

	var data map[string]string
	d := json.NewDecoder(f)
	if err := d.Decode(&data); err != nil && err != io.EOF {
		return nil, err
	}
	return data, nil
}

// PrintReport generates a detailed Finnish report from the extracted form data.
func PrintReport(data map[string]string) {
	// Extract relevant fields
	surname := data["Sukunimi"]
	firstname := data["Etunimi"]
	periodStart := data["alkupäivä"]
	periodEnd := data["loppupäivä"]
	contactRaw := data["Hoitavan tahon yhteyshenkilö nimi ja ammatti yhteystiedot puhelinnumero puhelinaika ja sähköpostiosoite"]

	// Parse contact: expected format "Name, Title, ..."
	parts := strings.Split(contactRaw, ",")
	contactName := strings.TrimSpace(parts[0])
	contactTitle := strings.TrimSpace(parts[1])

	// Construct sentences
	// First sentence: Role Name on selvittänyt opiskelija/oppilas Firstname Surname tuen tarpeen...
	report1 := fmt.Sprintf("%s %s on selvittänyt opiskelija/oppilas %s %s tuen tarpeen erityisin opetusjärjestelyin %s.",
		contactTitle, contactName, firstname, surname, periodStart)

	// Second sentence: Name kirjaa, että on vahvistanut lääkärin/psykologin selvitykset...
	report2 := fmt.Sprintf("%s kirjaa, että on vahvistanut lääkärin/psykologin selvitykset / tutkimukset terveydentilasta on tehty tuen järjestämiseksi erityisin opetusjärjestelyin.",
		contactName)

	// Third sentence: Selvitys on voimassa start - end välisenä aikana.
	report3 := fmt.Sprintf("Selvitys on voimassa %s - %s välisenä aikana.", periodStart, periodEnd)

	// Print the report
	fmt.Println(report1)
	fmt.Println(report2)
	fmt.Println(report3)
}
